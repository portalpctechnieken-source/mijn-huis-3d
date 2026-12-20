// Home Assistant provides the data. This panel never calls an API itself.
const key='mh.ios.energy.v1';
const fields=[
  ['power','Netvermogen','W of kW'],
  ['import','Afname','Wh of kWh'],
  ['export','Teruglevering','Wh of kWh'],
  ['gas','Gas','m³ of liter'],
  ['water','Water','m³ of liter']
];
const totals=fields.slice(1);
const priceUnit=k=>k==='gas'||k==='water'?'m³':'kWh';
const format=(value,places=2)=>value.toLocaleString('nl-BE',{minimumFractionDigits:places,maximumFractionDigits:places});
const euro=v=>v==null?'—':(v<=-.005?'−':'')+'€ '+format(Math.abs(v));
const floorMonth=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),1).getTime()};
const slot=t=>Math.floor(t/900000)*900000;
const finite=n=>Number.isFinite(n)&&n>=0;
const inputText=v=>Number.isFinite(v)?String(v).replace('.',','):'';
const sensorId=s=>typeof s==='string'&&/^sensor\.[a-z0-9_]+$/.test(s);
const readoutAt=t=>new Date(t).toLocaleString('nl-BE',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
const powerAge=30000,counterAge=300000;

function factor(k,s){
  const u=String(s?.attributes?.unit_of_measurement||'').trim().toLowerCase();
  if(k==='power')return u==='w'?1:u==='kw'?1000:0;
  if(k==='import'||k==='export')return u==='kwh'?1:u==='wh'?0.001:0;
  return ['m³','m3'].includes(u)?1:['l','liter','litre'].includes(u)?0.001:0;
}
function reading(k,s,now){
  const f=factor(k,s);
  const ts=Date.parse(s?.last_reported||s?.last_updated||s?.last_changed||'');
  const raw=String(s?.state??'').trim();
  if(!f||!Number.isFinite(ts)||ts>now+5000||now-ts>(k==='power'?powerAge:counterAge)||
     !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw))return null;
  const n=Number(raw)*f;
  return Number.isFinite(n)&&(k==='power'||n>=0)?{ts,n}:null;
}
function parse(raw,places,max,positive){
  const s=raw.trim().replace(',','.');
  if(!s)return null;
  if(!new RegExp('^(?:[0-9]+(?:[.][0-9]{1,'+places+'})?|[.][0-9]{1,'+places+'})$').test(s))return NaN;
  const n=Number(s);
  return finite(n)&&n<=max&&(!positive||n>0)?n:NaN;
}
function empty(){return {map:{},rates:{},limit:3,budget:null,baseline:{}}}
function load(){
  const cfg=empty();
  try{
    const p=JSON.parse(localStorage.getItem(key));
    if(!p)return cfg;
    for(const [k] of fields){
      if(sensorId(p.map?.[k]))cfg.map[k]=p.map[k];
      if(k==='power')continue;
      if(finite(p.rates?.[k])&&p.rates[k]<=1000)cfg.rates[k]=p.rates[k];
      const b=p.baseline?.[k];
      if(b&&b.id===cfg.map[k]&&finite(b.ts)&&finite(b.n)&&finite(b.max)&&b.max>=b.n&&b.ts<=Date.now()+5000)cfg.baseline[k]=b;
    }
    if(finite(p.limit)&&p.limit>0&&p.limit<=1000)cfg.limit=p.limit;
    if(finite(p.budget)&&p.budget>0&&p.budget<=999999.99)cfg.budget=p.budget;
  }catch{}
  return cfg;
}

// Each sensor event counts once, including when a heartbeat repeats the same value.
function trend(rows,value){
  if(!value){rows.length=0;return}
  const prev=rows[rows.length-1];
  if(prev&&prev.ts===value.ts&&prev.n===value.n)return;
  if(prev&&(value.ts<=prev.ts||value.ts-prev.ts>powerAge))rows.length=0;
  rows.push(value);
  while(rows.length>1&&rows[1].ts<=value.ts-60000)rows.shift();
}
function highMinute(rows,kw){
  return rows.length>1&&rows[rows.length-1].ts-rows[0].ts>=60000&&rows.every(p=>p.n>=kw*1000);
}
function quarter(start,reading,now){
  if(!start||!reading||slot(start.ts)!==slot(now)||slot(reading.ts)!==slot(now)||
     start.ts-slot(now)>30000||now-reading.ts>powerAge||reading.ts-start.ts<60000||reading.n<start.n)return null;
  return (reading.n-start.n)*3600000/(reading.ts-start.ts);
}

export function installEnergy(host,{onChange=()=>{}}={}){
  const ui=document.createElement('div');
  ui.className='en-root';
  ui.innerHTML=`
    <div class="en-card">
      <div class="en-top"><h3>Verbruik</h3><button type="button" class="en-edit" aria-controls="enForm" aria-expanded="false">Instellen</button></div>
      <div class="en-values">
        <div><span>Netvermogen</span><strong id="enPower">—</strong></div>
        <div><span>Lopend kwartier</span><strong id="enAverage">—</strong></div>
      </div>
      <p id="enInfo"></p><p id="enWarning" role="status" hidden></p>
    </div>
    <div class="en-card">
      <h3 id="enMonth">Deze maand</h3>
      <div class="en-values">
        <div><span>Kostenraming</span><strong id="enCost">—</strong></div>
        <div><span>Maandbudget</span><strong id="enBudget">—</strong></div>
      </div>
      <progress id="enProgress" max="100" aria-label="Gebruikt maandbudget" hidden></progress>
      <p id="enRemaining"></p><p id="enScope"></p>
    </div>
    <form id="enForm" class="en-card" hidden autocomplete="off">
      <h3>Mijn meters en tarieven</h3>
      <p>Kies netvermogen met positieve afname en negatieve teruglevering. Gebruik voor de overige sensoren oplopende totaaltellers, geen dagstanden.</p>
      ${fields.map(([k,name,unit])=>`<div class="en-field"><label>${name} <span>· ${unit}</span><select name="${k}"></select></label>
        ${k==='power'?'':'<label>€ / '+priceUnit(k)+'<input type="text" name="'+k+'Rate" inputmode="decimal" maxlength="12" placeholder="Prijs"></label>'}</div>`).join('')}
      <p>Gebruik euro per eenheid. Gasprijzen per kWh reken je eerst om naar euro per m³ met de factor op je factuur. Vul bij teruglevering je vergoeding in.</p>
      <div class="en-options">
        <label>Piekgrens (kW)<input name="limit" type="text" inputmode="decimal" maxlength="8" required></label>
        <label>Budget (€ / maand)<input name="budget" type="text" inputmode="decimal" maxlength="10" placeholder="Optioneel"></label>
      </div>
      <p>Je krijgt in deze app een waarschuwing na één minuut hoge afname of een hoog kwartiergemiddelde. Laat het budget leeg om de budgetmelding uit te zetten.</p>
      <button type="submit">Instellingen opslaan</button>
    </form>
    <p id="enNote" role="status"></p>`;
  host.append(ui);
  const $=id=>ui.querySelector('#'+id);
  const show=(id,text)=>{const x=$(id);if(x.textContent!==text)x.textContent=text};
  const form=$('enForm'),edit=ui.querySelector('.en-edit'),f=k=>form.elements.namedItem(k);
  let cfg=load(),states=new Map(),connected=false,lastUpdate=0,quarterStart=null,prior='',savedAt=0,dirty=false;
  const rows=[];
  function persist(){
    try{localStorage.setItem(key,JSON.stringify(cfg));dirty=false;savedAt=Date.now();return true}
    catch{show('enNote','Bewaren in deze browser lukt niet. Instellingen gelden alleen tot je de pagina sluit.');return false}
  }
  function fill(){
    for(const [k] of fields){
      const select=f(k),selected=cfg.map[k]||'';
      const options=[new Option('Geen sensor','')];
      const candidates=[...states.values()].filter(s=>factor(k,s));
      const label=s=>String(s.attributes?.friendly_name||s.entity_id).slice(0,110);
      candidates.sort((a,b)=>label(a).localeCompare(label(b),'nl'));
      for(const s of candidates)options.push(new Option(label(s)+' · '+s.entity_id,s.entity_id));
      if(selected&&!candidates.some(s=>s.entity_id===selected))options.push(new Option(selected+' · niet beschikbaar',selected));
      select.replaceChildren(...options);select.value=selected;
      if(k!=='power')f(k+'Rate').value=inputText(cfg.rates[k]);
    }
    f('limit').value=inputText(cfg.limit);f('budget').value=inputText(cfg.budget);
  }
  function toggle(open){
    if(open)fill();
    edit.textContent=open?'Annuleren':'Instellen';
    edit.setAttribute('aria-expanded',String(open));form.hidden=!open;
    if(open){show('enNote','');form.scrollIntoView({block:'start'})}
  }
  edit.onclick=()=>toggle(form.hidden);
  function render(now=Date.now()){
    const online=connected&&now-lastUpdate<=powerAge;
    const get=k=>online?reading(k,states.get(cfg.map[k]),now):null;
    const power=get('power'),imp=get('import');
    trend(rows,power);
    if(!online||!imp||slot(imp.ts)!==slot(now))quarterStart=null;
    else if(!quarterStart||slot(quarterStart.ts)!==slot(now)||imp.n<quarterStart.n)quarterStart=imp;
    const avg=quarter(quarterStart,imp,now),warnings=[];
    const watt=power?format(Math.abs(power.n),0)+' W'+(power.n<0?' terug':''):'—';
    show('enPower',watt);
    show('enAverage',avg===null?'—':format(avg,3)+' kW');
    if(highMinute(rows,cfg.limit))warnings.push('Al één minuut minstens '+inputText(cfg.limit)+' kW afname.');
    else if(avg!==null&&avg>=cfg.limit)warnings.push('Hoge kwartierafname · '+format(avg,2)+' kW.');
    show('enInfo',!online?'Geen verbinding met Home Assistant.':
      !cfg.map.power&&!cfg.map.import?'Kies je sensoren via Instellen.':
      (cfg.map.power&&!power?'Geen recente vermogensmeting. ':'')+
      (!cfg.map.import?'Kies een afnameteller voor het kwartier.':avg===null?
        'Kwartiergemiddelde na minstens één minuut met een recente tellerstand vanaf de kwartierstart.':
        'Gemiddelde afname vanaf '+readoutAt(quarterStart.ts)+'.'));
    const start=floorMonth(now);
    let sum=0,partial=false;
    const included=[];
    for(const [k,name] of totals){
      const r=get(k),id=cfg.map[k],rate=cfg.rates[k];
      if(!r||r.ts<start){partial=true;continue}
      let base=cfg.baseline[k];
      if(!base||base.id!==id||base.ts<start||base.ts>r.ts||r.n<base.max){
        cfg.baseline[k]={id,ts:r.ts,n:r.n,max:r.n};dirty=true;savedAt=0;partial=true;continue;
      }
      if(r.n>base.max){base.max=r.n;dirty=true}
      if(!finite(rate)||r.ts<=base.ts){partial=true;continue}
      const value=(r.n-base.n)*rate;
      if(!Number.isFinite(value)){partial=true;continue}
      sum+=k==='export'?-value:value;
      if(base.ts-start>60000)partial=true;
      included.push(name.toLowerCase()+' vanaf '+readoutAt(base.ts));
    }
    if(dirty&&now-savedAt>=60000)persist();
    const cost=included.length?Math.round(sum*100)/100:null;
    const limit=cfg.budget,over=cost!==null&&limit!==null&&cost>=limit;
    if(over)warnings.push((partial?'Deelraming':'Raming')+' bereikt het maandbudget van '+euro(limit)+'.');
    const alert=warnings.join(' ');
    $('enWarning').hidden=!alert;show('enWarning',alert);
    show('enMonth','Kosten in '+new Date(now).toLocaleDateString('nl-BE',{month:'long'}));
    show('enCost',euro(cost));show('enBudget',euro(limit));
    const progress=$('enProgress');progress.hidden=cost===null||limit===null;
    if(!progress.hidden)progress.value=Math.max(0,Math.min(100,cost/limit*100));
    show('enRemaining',limit===null?'Geen maandbudget ingesteld.':cost===null?'Nog geen kosten beschikbaar.':
      (partial?'Gedeeltelijk · ':'')+(over?euro(cost-limit)+' boven budget.':euro(limit-cost)+' over.'));
    show('enScope',included.length?(partial?'Deelraming voor ':'Raming voor ')+included.join(', ')+'. Met huidige tarieven, zonder vaste kosten.':
      !online?'Wachten op actuele meetgegevens.':'Kies totaaltellers en tarieven. Per teller zijn twee recente metingen nodig.');
    const summary={power:watt,cost:euro(cost),budget:euro(limit),alert};
    const stamp=JSON.stringify(summary);
    if(prior!==stamp){prior=stamp;onChange(summary)}
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const next=empty(),seen=new Set();
    function fail(field,text){show('enNote',text);field.focus()}
    for(const [k,name] of fields){
      const id=f(k).value;
      if(id){
        if(!sensorId(id)||seen.has(id))return fail(f(k),'Kies voor elke meting een eigen sensor.');
        seen.add(id);next.map[k]=id;
        if(cfg.map[k]===id&&cfg.baseline[k])next.baseline[k]=cfg.baseline[k];
      }
      if(k!=='power'){
        const rate=parse(f(k+'Rate').value,6,1000,false);
        if(Number.isNaN(rate))return fail(f(k+'Rate'),name+' vraagt € 0 tot € 1.000 met maximaal zes decimalen.');
        if(rate!==null)next.rates[k]=rate;
      }
    }
    next.limit=parse(f('limit').value,3,1000,true);
    next.budget=parse(f('budget').value,2,999999.99,true);
    if(!next.limit)return fail(f('limit'),'Geef een piekgrens tussen 0,001 en 1.000 kW.');
    if(Number.isNaN(next.budget))return fail(f('budget'),'Vul een positief bedrag in met maximaal twee decimalen, of laat dit veld leeg.');
    if(cfg.map.power!==next.map.power)rows.length=0;
    if(cfg.map.import!==next.map.import)quarterStart=null;
    cfg=next;toggle(false);render();
    if(persist())show('enNote','Opgeslagen in deze browser.');
    edit.focus({preventScroll:true});edit.scrollIntoView({block:'center'});
  };
  function update(list){
    const sensors=(Array.isArray(list)?list:[]).filter(s=>sensorId(s?.entity_id));
    states=new Map(sensors.map(s=>[s.entity_id,s]));
    connected=Array.isArray(list)&&list.length>0;
    lastUpdate=Date.now();render(lastUpdate);
  }
  function reset(){
    try{localStorage.removeItem(key)}catch{}
    cfg=empty();states.clear();rows.length=0;quarterStart=null;dirty=false;connected=false;
    toggle(false);fill();show('enNote','');prior='';render();
  }
  setInterval(()=>{if(!document.hidden)render()},10000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
  window.addEventListener('pagehide',()=>{if(dirty)persist()});
  render();return {update,reset};
}
