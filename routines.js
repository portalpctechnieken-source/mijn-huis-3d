// Routines are evaluated in the foreground. Only the HA bridge can issue a command.
(() => {
  'use strict';
  const KEY = (document.getElementById('houseTitle')?'mh.ios.home.v1.':'')+'portalpc.routines31', DAY = 86400000;
  const titles = {shop:'Boodschappenlijst', waste:'Afvalkalender', schedule:'Lichtschema’s', automation:'Sensormeldingen', history:'Geschiedenis'};
  const scope = () => window.huisToolScope?.() || '';
  const shown = () => document.visibilityState === 'visible';
  const short = s => String(s || '').trim().slice(0, 48);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
  const pad = x => String(x).padStart(2,'0');
  const day = d => [d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
  const clock = d => pad(d.getHours())+':'+pad(d.getMinutes());
  const ordinal = date => Date.parse(date+'T00:00:00Z') / DAY;
  const label = d => new Date(d * DAY).toLocaleDateString('nl-BE',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'});
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dlg, page, chosenHome, speech, popup, dismiss, lastDay, prior = new Map(), signature, activeHome, generation = 0;
  const find = sel => dlg.querySelector(sel);
  const say = message => { if (dlg?.open) find('.rtStatus').textContent = message; };
  function announce(message) {
    if (!shown() || !document.body) return;
    if (dlg?.open) {say(message); return;}
    popup ??= Object.assign(document.createElement('div'), {id:'rt31Notice'});
    popup.setAttribute('role','status');
    popup.textContent = message;
    const dialogs = document.querySelectorAll('dialog[open]');
    (dialogs[dialogs.length-1] || document.body).append(popup);
    clearTimeout(dismiss);
    dismiss = setTimeout(() => popup.remove(), 9500);
  }
  function save(data) {
    try { localStorage.setItem(KEY,JSON.stringify(data)); return true; }
    catch { announce('Opslaan lukt niet. Controleer de lokale opslag.'); return false; }
  }
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY)) || {shop:[],waste:[],schedule:[],automation:[],history:[]};
      for (const k of Object.keys(titles)) if (!Array.isArray(data[k])) throw Error();
      const keep = data.history.filter(x => x.at > Date.now()-7*DAY && x.at <= Date.now());
      if (keep.length !== data.history.length) { data.history = keep; save(data); }
      return data;
    } catch { announce('Lokale gegevens zijn niet beschikbaar. Controleer de opslag van je browser.'); return null; }
  }
  function log(data, home, text) {
    data.history.unshift({at:Date.now(),home,text});
    data.history.length = Math.min(150,data.history.length);
    return text;
  }
  function pickup(item, today) {
    const start = ordinal(item.date);
    return start + Math.max(0, Math.ceil((today-start)/item.period))*item.period;
  }
  function wasteCheck() {
    if (!shown()) return;
    const data = read();
    if (!data) return;
    const today = ordinal(day(new Date())), messages = [];
    for (const item of data.waste) {
      const left = pickup(item,today)-today;
      if ((left===0 || left===1) && item.seen !== today) {
        item.seen = today;
        messages.push(log(data,'',(left ? 'Morgen' : 'Vandaag')+' ophaling van '+item.name));
      }
    }
    if (messages.length && save(data)) announce(messages.join(' · '));
    if (dlg?.open && (page==='history' || (page==='waste' && lastDay!==today))) list();
    lastDay = today;
  }

  const isLight = row => /^light\.[a-z0-9_]+$/.test(row.id) &&
    ['on','off'].includes(row.state) && window.huisToolSelected?.(row.id) === true;
  const binary = row => /^binary_sensor\.[a-z0-9_]+$/.test(row.id);
  const isSensor = row => binary(row) ? ['off','on'].includes(row.state) :
    /^sensor\.[a-z0-9_]+$/.test(row.id) && /^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(row.state) && Number.isFinite(Number(row.state));
  const sources = key => !scope() || !shown() ? [] :
    (window.huisToolSources?.() || []).filter(key==='schedule' ? isLight : isSensor);
  const active = (rule,row) => rule.op==='motion' ? binary(row) && row.state==='on' :
    !binary(row) && (rule.op==='above' ? Number(row.state) > rule.limit : Number(row.state) < rule.limit);
  const sensorText = rule => rule.op==='motion' ? 'Signaal actief' :
    (rule.op==='above' ? 'Boven ' : 'Onder ')+rule.limit.toLocaleString('nl-BE',{maximumFractionDigits:8})+' '+rule.unit;
  const repeat = rule => rule.weekday==='all' ? 'Dagelijks' :
    ['Zondag','Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag'][Number(rule.weekday)];
  const due = (rule,now) => rule.clock===clock(now) && (rule.weekday==='all' || Number(rule.weekday)===now.getDay());

  async function switchAt(id,home,stamp) {
    const start = generation;
    const run = async () => {
      const now = new Date();
      if (start!==generation || !shown() || scope()!==home || day(now)+clock(now)!==stamp) return;
      const data = read();
      const job = data?.schedule.find(x => x.key===id && x.home===home && x.consent===true);
      if (!job || !due(job,now) || job.done===stamp || !['on','off'].includes(job.action)) return;
      const lamp = sources('schedule').find(row => row.id===job.id);
      if (!lamp || short(lamp.name || lamp.id)!==job.name || typeof window.huisToolSwitch !== 'function') return;
      job.done = stamp;
      if (!save(data)) return; // Reserve before dispatch, including on failure.
      const action = job.action==='on' ? 'aan' : 'uit';
      let result = 'Was al '+action;
      if (lamp.state !== job.action) {
        try {
          await window.huisToolSwitch(job.id,job.action==='on',home);
          result = 'Opdracht verzonden · '+action;
        } catch { result = 'Schakelen mislukt · controleer de lamp'; }
      }
      const latest = read();
      if (!latest) return;
      const message = log(latest,home,job.name+' · '+result);
      if (save(latest) && shown() && scope()===home) {
        announce(message);
        if (dlg?.open && page==='history') list();
      }
    };
    if (navigator.locks?.request) await navigator.locks.request(KEY,run);
    else await run();
  }
  // Require observations on both sides of the minute boundary. Never catch up.
  function poll() {
    const home = scope(), now = new Date(), next = new Map(), messages = [], jobs = [];
    const old = prior;
    prior = next;
    if (!shown() || home!==activeHome) {generation++; activeHome = home;}
    if (!shown()) return;
    const data = read();
    if (!data) return;
    if (dlg?.open && chosenHome!==home && ['schedule','automation','history'].includes(page)) {
      open(page);
      say('Verbinding gewijzigd. Controleer je keuze opnieuw.');
    }
    if (!home) return;
    for (const key of ['schedule','automation']) {
      if (!data[key].length) continue;
      const rows = new Map(sources(key).map(row => [row.id,row]));
      if (key==='schedule' && !rows.size) generation++;
      for (const rule of data[key]) {
        if (rule.home!==home || rule.consent!==true) continue;
        const row = rows.get(rule.id);
        if (!row || short(row.name || row.id)!==rule.name || (key==='automation' && short(row.unit)!==rule.unit)) continue;
        const prev = old.get(rule.key);
        const hit = key==='automation' && active(rule,row);
        next.set(rule.key,{now,home,hit});
        if (!prev || prev.home!==home || now-prev.now<0 || now-prev.now>60000) continue;
        if (key==='automation') {
          if (!prev.hit && hit) messages.push(log(data,home,rule.name+' · '+sensorText(rule)));
        } else if (due(rule,now) && clock(prev.now)!==rule.clock) jobs.push(rule.key);
      }
    }
    if (messages.length && save(data)) announce(messages.join(' · '));
    for (const id of jobs) switchAt(id,home,day(now)+clock(now)).catch(() => announce('Lichtschema kon niet starten.'));
    if (dlg?.open && ['automation','schedule'].includes(page)) bindSources();
    if (dlg?.open && page==='history' && messages.length) list();
  }

  function content(key) {
    if (key==='history') return `<p>Hier zie je ophaalherinneringen, sensormeldingen en lichtopdrachten van dit toestel. Maximaal 150 gebeurtenissen. Na zeven dagen verdwijnen ze bij het volgende gebruik. Er worden geen beelden of geluidsopnames bewaard.</p>`;
    if (key==='shop') return `<p>Deze lijst blijft in deze browser. Scheid meerdere producten met een komma.</p>
      <label>Producten<input name="item" maxlength="240" required placeholder="Melk, brood, appels"></label>
      <div class="rtButtons"><button type="submit">Toevoegen</button>
      ${Speech ? '<button type="button" data-mic>Inspreken</button>' : ''}</div>
      <small>${Speech ? 'Controleer je tekst voor je toevoegt. Je browser kan spraak door een externe dienst laten verwerken.' : 'Inspreken via de browser is hier niet beschikbaar. Typ je lijst of gebruik de microfoon op je toetsenbord.'}</small>`;
    if (key==='waste') return `<p>Vul je eigen ophaaldagen in. Het dashboard herinnert je hier de dag voordien en op de dag zelf zolang het zichtbaar is.</p>
      <label>Afvalsoort<input name="name" required maxlength="36" placeholder="Bijvoorbeeld PMD"></label>
      <div class="rtPair"><label>Eerste ophaling<input name="date" type="date" required min="${day(new Date())}" max="9999-12-31"></label>
      <label>Herhaling<select name="period"><option value="7">Elke week</option><option value="14">Om de twee weken</option></select></label></div>
      <button type="submit">Ophaling toevoegen</button>`;
    const light = key==='schedule';
    return `<p>${light ? 'Een ingeschakeld schema bedient je lamp via Home Assistant. Houd dit dashboard zichtbaar en verbonden. Gemiste tijdstippen worden overgeslagen. Gebruik de lokale tijd van dit toestel.' :
      'Ontvang hier een melding zodra een waarde de grens overschrijdt of een sensor actief wordt. Alleen bij zichtbare en verbonden dashboards. Korte signalen tussen twee metingen kunnen gemist worden.'}</p>
      <p class="rtHint"></p>
      <fieldset><label>${light?'Lamp':'Sensor'}<select name="source" required></select></label>
      ${light ? `<label>Herhalen<select name="weekday"><option value="all">Dagelijks</option>
      ${Array.from({length:7},(_,i) => `<option value="${(i+1)%7}">${repeat({weekday:String((i+1)%7)})}</option>`).join('')}</select></label>
      <div class="rtPair"><label>Tijd<input name="clock" type="time" required></label>
      <label>Opdracht<select name="action" required><option value="">Kies…</option><option value="on">Aan</option><option value="off">Uit</option></select></label></div>` :
      `<div class="rtPair" data-number hidden><label>Meld bij<select name="op"><option value="above">Boven</option><option value="below">Onder</option></select></label>
      <label>Grens <span data-unit></span><input name="limit" type="number" step="any"></label></div>
      <small data-motion hidden>Bij beweging of een ander binair signaal volgt een melding bij de overgang van uit naar aan.</small>`}
      <label class="rtCheck"><input name="consent" type="checkbox" required>${light ? 'Ik geef dit toestel toestemming om deze lamp volgens dit schema te schakelen.' : 'Ik wil voor deze sensor meldingen op dit dashboard ontvangen.'}</label>
      <button type="submit">${light?'Schema activeren':'Melding activeren'}</button></fieldset>`;
  }
  function bindSources() {
    const rows = sources(page), select = find('[name=source]');
    const sig = JSON.stringify(rows.map(x => [x.id,x.name,x.unit]));
    if (signature===sig) return;
    const selected = rows.find(row => row.id===select.value);
    const same = selected && select.selectedOptions[0]?.text===(selected.name || selected.id)+' · '+selected.id &&
      (page==='schedule' || find('[data-unit]').textContent===short(selected.unit));
    signature = sig;
    select.replaceChildren(new Option('Maak een keuze…',''),...rows.map(row => new Option((row.name || row.id)+' · '+row.id,row.id)));
    find('fieldset').disabled = !rows.length;
    find('.rtHint').textContent = rows.length ? '' : page==='schedule' ?
      'Geen bereikbare lamp. Verbind Home Assistant en kies een lamp bij Koppelingen.' :
      'Geen actuele metingen. Verbind Home Assistant en controleer je sensoren.';
    if (same) select.value = selected.id;
    else sourceChanged();
    list();
  }
  function sourceChanged() {
    const row = sources(page).find(x => x.id===find('[name=source]').value);
    find('[name=consent]').checked = false;
    if (page==='automation') {
      const numeric = !!row && !binary(row);
      find('[data-number]').hidden = !numeric;
      find('[data-motion]').hidden = !row || numeric;
      find('[data-unit]').textContent = numeric ? short(row.unit) : '';
      find('[name=limit]').required = numeric;
      find('[name=limit]').disabled = !numeric;
      find('[name=limit]').value = '';
    }
  }
  function list() {
    const data = read();
    if (!data) return;
    const today = ordinal(day(new Date()));
    let items = data[page].filter(x => !x.home || x.home===scope());
    if (page==='waste') items.sort((a,b) => pickup(a,today)-pickup(b,today));
    const rows = ['schedule','automation'].includes(page) ? sources(page) : [];
    find('.rtList').innerHTML = items.map(item => {
      if (page==='history') return `<li><div><small>${new Date(item.at).toLocaleString('nl-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</small>${esc(item.text)}</div></li>`;
      let text;
      if (page==='shop') {
        text = `<label class="rtCheck"><input type="checkbox" data-mark="${esc(item.key)}" ${item.done?'checked':''}><span>${esc(item.name)}</span></label>`;
      } else {
        let detail;
        if (page==='waste') {
          const date = pickup(item,today);
          detail = (date===today?'Vandaag · ':date===today+1?'Morgen · ':'')+label(date)+(item.period===7?' · wekelijks':' · tweewekelijks');
        } else {
          const linked = rows.some(x => x.id===item.id && short(x.name || x.id)===item.name && (page==='schedule' || short(x.unit)===item.unit));
          detail = page==='schedule' ? repeat(item)+' · '+item.clock+(item.action==='on'?' aan':' uit') : sensorText(item);
          if (!linked) detail += ' · Niet beschikbaar';
        }
        text = `<div><b>${esc(item.name)}</b><small>${esc(detail)}</small></div>`;
      }
      return `<li>${text}<button type="button" data-remove="${esc(item.key)}" aria-label="Verwijder ${esc(item.name)}">Verwijder</button></li>`;
    }).join('');
    find('.rtCount').textContent = page==='shop' ? items.filter(x => !x.done).length+' nog te halen' :
      page==='history' ? (items.length?'Afgelopen zeven dagen':'Nog geen gebeurtenissen') :
      page==='waste' ? (items.length?'Volgende ophalingen':'Nog geen ophalingen') :
      items.length ? 'Je regels voor deze woning' : 'Nog geen regels voor deze woning';
    find('[data-clear]').hidden = page==='history' ? !items.length : page!=='shop' || !items.some(x => x.done);
  }
  function submit(e) {
    e.preventDefault();
    const data = read(), f = Object.fromEntries(new FormData(e.target));
    if (!data) return;
    const items = data[page];
    if (page==='shop') {
      const names = f.item.split(',').map(s => s.trim()).filter(Boolean);
      if (!names.length) return say('Vul een product in.');
      for (const name of names) items.push({key:uid(),name,done:false});
    } else if (page==='waste') {
      if (!short(f.name) || !Number.isInteger(ordinal(f.date))) return say('Controleer de afvalsoort en datum.');
      items.push({key:uid(),name:short(f.name),date:f.date,period:Number(f.period)});
    } else {
      const row = sources(page).find(x => x.id===f.source);
      if (!row || !chosenHome || scope()!==chosenHome || !f.consent) return say('Controleer je verbinding en kies het apparaat opnieuw.');
      const rule = {key:uid(),home:chosenHome,id:row.id,name:short(row.name || row.id),consent:true};
      if (page==='schedule') {
        if (items.some(x => x.home===chosenHome && x.id===row.id && x.clock===f.clock && (x.weekday===f.weekday || [x.weekday,f.weekday].includes('all')))) return say('Deze lamp heeft al een schema op dit tijdstip.');
        Object.assign(rule,{clock:f.clock,action:f.action,weekday:f.weekday});
      } else {
        if (!binary(row) && (!f.limit || !Number.isFinite(Number(f.limit)))) return say('Vul een geldige grens in.');
        Object.assign(rule,{op:binary(row)?'motion':f.op,unit:short(row.unit),limit:binary(row)?0:Number(f.limit)});
        if (items.some(x => x.home===chosenHome && x.id===row.id && x.limit===rule.limit && x.op===rule.op)) return say('Deze melding bestaat al.');
      }
      items.push(rule);
    }
    if (!save(data)) return;
    e.target.reset();
    say('Opgeslagen op dit toestel.');
    if (page==='waste') wasteCheck();
    if (page==='shop') {stopSpeech(); find('[name=item]').focus();}
    if (['schedule','automation'].includes(page)) {
      sourceChanged();
      // Establish the initial sensor state without firing an action.
      const rule = items.at(-1), row = sources(page).find(x => x.id===rule.id);
      if (row) prior.set(rule.key,{now:new Date(),home:chosenHome,hit:page==='automation' && active(rule,row)});
    }
    list();
  }

  function stopSpeech() {
    const rec = speech;
    speech = null;
    if (rec) {rec.abort(); const b = find('[data-mic]'); if (b) b.textContent = 'Inspreken';}
  }
  function dictate() {
    if (speech) {stopSpeech(); say('Gestopt.'); return;}
    try {
      const rec = speech = new Speech();
      rec.lang = 'nl-BE';
      rec.onresult = e => {
        if (speech!==rec || !shown() || !dlg.open) return;
        const field = find('[name=item]');
        field.value = [field.value.trim(),e.results[0][0].transcript.trim()].filter(Boolean).join(', ').slice(0,240);
        say('Controleer de tekst en kies Toevoegen.');
      };
      rec.onerror = () => {if (speech===rec) say('Inspreken lukt niet. Typ je producten of gebruik de microfoon op je toetsenbord.');};
      rec.onend = () => {if (speech===rec) {speech = null; find('[data-mic]').textContent = 'Inspreken';}};
      rec.start();
      find('[data-mic]').textContent = 'Stoppen';
      say('Ik luister…');
    } catch {stopSpeech(); say('Inspreken lukt hier niet. Typ je producten.');}
  }
  function open(key) {
    if (!Object.hasOwn(titles,key)) return;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'rt31';
      dlg.setAttribute('aria-labelledby','rtTitle');
      document.body.append(dlg);
      dlg.addEventListener('close',stopSpeech);
      dlg.addEventListener('submit',submit);
      dlg.addEventListener('change',e => {
        const f = e.target;
        if (f.name==='source') sourceChanged();
        else if (f.dataset.mark) {
          const data = read();
          const item = data?.shop.find(x => x.key===f.dataset.mark);
          if (!item) return list();
          item.done = f.checked;
          if (!save(data)) f.checked = !f.checked;
          find('.rtCount').textContent = data.shop.filter(x => !x.done).length+' nog te halen';
          find('[data-clear]').hidden = !data.shop.some(x => x.done);
        } else if (f.name!=='consent' && find('[name=consent]')) find('[name=consent]').checked = false;
      });
      dlg.addEventListener('click',e => {
        const btn = e.target.closest('button');
        if (!btn || btn.type==='submit') return;
        if (btn.hasAttribute('data-close')) return dlg.close();
        if (btn.hasAttribute('data-mic')) return dictate();
        const data = read();
        if (!data) return;
        if (btn.dataset.remove) data[page] = data[page].filter(x => x.key!==btn.dataset.remove);
        else if (page==='shop') data.shop = data.shop.filter(x => !x.done);
        else if (page==='history') data.history = data.history.filter(x => x.home && x.home!==scope());
        if (save(data)) {list(); say('Verwijderd.');}
      });
    }
    stopSpeech();
    chosenHome = scope();
    page = key;
    signature = null;
    dlg.innerHTML = `<div class="rtHead"><h2 id="rtTitle">${titles[key]}</h2><button type="button" data-close>Sluiten</button></div>
      <div class="rtBody"><form autocomplete="off">${content(key)}</form>
      <div role="status" class="rtStatus"></div><h3 class="rtCount"></h3><ul class="rtList"></ul>
      <button type="button" data-clear hidden>${key==='history'?'Geschiedenis wissen':'Afgevinkte producten wissen'}</button></div>`;
    if (!dlg.open) dlg.showModal();
    if (['schedule','automation'].includes(page)) bindSources();
    else list();
  }
  window.portalRoutines = {open};
  window.addEventListener('huis-sources',poll);
  window.addEventListener('storage',e => { if ((!e.key || e.key===KEY) && dlg?.open) list(); });
  document.addEventListener('visibilitychange',() => {
    generation++;
    prior.clear();
    popup?.remove();
    stopSpeech();
    if (shown()) wasteCheck();
  });
  setInterval(wasteCheck,60000);
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',wasteCheck);
  else wasteCheck();
})();
