/* Eigen Woning. Alleen de gekozen zender wordt benaderd, na een tik op afspelen. */
(() => {
  'use strict';
  // De publieke AAC- en MP3-kanalen van VRT. Geen voorgeselecteerde provincie.
  const groups = [
    ['Radio', [
      ['radio1','Radio 1'], ['stubru','Studio Brussel'], ['mnm','MNM'],
      ['klara','Klara'], ['radiobene','Radio Bene'], ['stubru_tijdloze','De Tijdloze']
    ]],
    ['Radio 2 per provincie', [
      ['ra2ant','Antwerpen'], ['ra2lim','Limburg'], ['ra2ovl','Oost-Vlaanderen'],
      ['ra2vlb','Vlaams-Brabant'], ['ra2wvl','West-Vlaanderen']
    ]],
    ['Themazenders', [
      ['radio1_classics','Radio 1 Classics'], ['radio2_relax','Radio 2 Relax'],
      ['klaracontinuo','Klara Continuo'], ['mnm_hits','MNM Hits'], ['ketnetradio','Ketnet Hits'],
      ['stubru_bruut','StuBru Bruut'], ['stubru_dejarennul','StuBru De Jaren Nul'],
      ['stubru_tgs','StuBru Vuurland'], ['stubru_untz','StuBru UNTZ']
    ]]
  ];
  const stations = new Map(groups.flatMap(([,items]) => items));
  const players = {
    kijkradio: [
      ['Nostalgie','Kijk mee in de studio','https://nl.nostalgie.be/nieuws/visual-radio-play-nostalgie'],
      ['Qmusic','Kies “Kijk live” bij Qmusic','https://qmusic.be/'],
      ['JOE','Kies “Kijk live” bij JOE','https://joe.be/']
    ],
    tv: [
      ['VRT 1','VRT MAX','https://www.vrt.be/vrtmax/livestream/video/vrt1/'],
      ['VRT Canvas','VRT MAX','https://www.vrt.be/vrtmax/livestream/video/vrt-canvas/'],
      ['Ketnet','VRT MAX','https://www.vrt.be/vrtmax/livestream/video/ketnet/'],
      ['VTM GO','Live tv en tv-gids','https://www.vtmgo.be/vtmgo/live-kijken'],
      ['Play','Live kijken','https://www.play.tv/live-kijken'],
      ['YouTube','Video’s zoeken en bekijken','https://www.youtube.com/'],
      ['YouTube Live','Livestreams','https://www.youtube.com/live']
    ]
  };
  const labels = {radio:'Radio', kijkradio:'Kijkradio', tv:'TV & YouTube'};
  const storage = (document.getElementById('houseTitle')?'mh.ios.home.v1.':'')+'ew.media.favorites';
  const favorites = new Set();
  let dialog, mini, list, status, now, star, mute, active, timeout, current = 'radio';
  const name = id => (id.startsWith('ra2') ? 'Radio 2 ' : '') + stations.get(id);

  function node(tag, parent, text, cls) {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    parent.append(n);
    return n;
  }
  function button(parent, text, action, cls) {
    const n = node('button',parent,text,cls);
    n.type = 'button';
    n.addEventListener('click',action);
    return n;
  }
  // Compact radio 32
  let held, hold, fold, miniHold;
  // Only radio owns this setting. Camera, intercom and device media volume stay separate.
  const soundKey = storage.replace(/favorites$/, 'sound.v1');
  let level=45, silenced=false, adjustable=true;
  let volumeRow, range, percent, deviceHint, recover, miniRecover;
  function readSound(){
    try {
      const saved=JSON.parse(localStorage.getItem(soundKey));
      if(Number.isInteger(saved?.level) && saved.level>=0 && saved.level<=100 &&
        typeof saved.muted==='boolean'){
        level=saved.level;
        silenced=saved.muted;
      }
    }catch{}
  }
  function rememberSound(){
    try{localStorage.setItem(soundKey,JSON.stringify({level,muted:silenced}))}catch{}
  }
  function setGain(audio){
    if(adjustable){
      try{
        const gain=level/100;
        audio.volume=gain;
        adjustable=Math.abs(audio.volume-gain)<.0001;
      }catch{adjustable=false}
    }
    // A read-only volume property must not turn a stored zero into full volume.
    audio.muted=silenced||(!adjustable && level===0);
  }
  function chooseSound(value,muted=false){
    level=value;
    silenced=muted;
    if(active)setGain(active.audio);
    rememberSound();
    refresh();
  }
  function recoverSound(){
    if(level!==0)return;
    chooseSound(adjustable?25:45);
    if(dialog.open && adjustable)range.focus({preventScroll:true});
  }
  function setupSound(){
    readSound();
    // Test an unattached element without a source before offering a percentage.
    try{
      const probe=document.createElement('audio');
      probe.volume=.45;
      adjustable=Math.abs(probe.volume-.45)<.0001;
    }catch{adjustable=false}
    volumeRow=node('div', dialog, '', 'ew-volume');
    const label=node('label',volumeRow,'Radiovolume');
    range=node('input',label);
    range.type='range';range.min='0';range.max='100';range.step='1';
    range.setAttribute('aria-label','Radiovolume');
    range.oninput=()=>chooseSound(range.valueAsNumber);
    percent=node('output',volumeRow);
    deviceHint=node('span',volumeRow,'Gebruik de volumeknoppen van je toestel.');
    recover=button(volumeRow,'',recoverSound,'ew-recover');
  }
  function renderSound(){
    volumeRow.hidden=current!=='radio' && !active && !held;
    range.parentElement.hidden=percent.hidden=!adjustable;
    deviceHint.hidden=adjustable;
    range.value=String(level);
    percent.textContent=level+'%';
    for (const control of [recover,miniRecover]){
      control.hidden=level!==0;
      control.textContent=adjustable?(active?'Geluid aan · 25%':'Volume op 25%'):'Geluid aan';
    }
    mini.classList.toggle('ew-silent',level===0);
  }

  function setup() {
    try {
      const saved = JSON.parse(localStorage.getItem(storage));
      if (Array.isArray(saved)) saved.forEach(id => { if (stations.has(id)) favorites.add(id); });
    } catch { /* Ook bruikbaar zonder lokale opslag. */ }
    dialog = node('dialog',document.body);
    dialog.id = 'ewMedia';
    dialog.setAttribute('aria-labelledby','ewMediaTitle');
    const head = node('div', dialog, '', 'ew-row');
    node('h2',head,'Luisteren en kijken').id = 'ewMediaTitle';
    button(head,'Sluiten',()=>dialog.close()).autofocus = true;
    const menu = node('div',dialog,'','ew-menu');
    for (const [key,label] of Object.entries(labels)) {
      button(menu,label,()=>show(key)).dataset.mode = key;
    }
    const bar = node('div', dialog, '', 'ew-player');
    status = node('div',bar,'','ew-status');
    status.setAttribute('role','status');
    now = node('div',bar,'','ew-options');
    fold = button(now,'Verkleinen',()=>dialog.close(),'ew-fold');
    fold.title='Verder luisteren terwijl je je huis bedient';
    hold = button(now,'Pauze',pauseOrResume);
    star = button(now,'Bewaar favoriet',toggleFavorite);
    mute = button(now,'Dempen',()=>chooseSound(level,!silenced));
    button(now,'Stop',()=>stop(),'ew-stop');
    setupSound();
    list = node('div', dialog, '', 'ew-list');
    mini = node('div',document.body,'','ew-mini');
    mini.id = 'ewMediaMini';
    mini.hidden = true;
    mini.setAttribute('role','group');
    mini.setAttribute('aria-label','Radio');
    button(mini,'Radio',()=>open('radio'),'ew-expand');
    miniHold = button(mini,'Pauze',pauseOrResume);
    const move=button(mini,'↑',()=>{
      const high=mini.classList.toggle('ew-high');
      move.textContent=high?'↓':'↑';
      move.setAttribute('aria-label',high?'Radio onderaan zetten':'Radio bovenaan zetten');
    },'ew-move');
    move.setAttribute('aria-label','Radio bovenaan zetten');
    button(mini,'Stop',()=>{ stop(); mini.hidden = true; },'ew-stop');
    miniRecover=button(mini,'',recoverSound,'ew-recover');
    dialog.addEventListener('close',refresh);
    window.addEventListener('pagehide',()=>stop());
  }
  function toggleFavorite() {
    const id = (active||held).id;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try { localStorage.setItem(storage, JSON.stringify([...favorites])); } catch {}
    refresh();
    if (current === 'radio') renderStations();
  }
  function pauseOrResume(){
    if (active) {
      const {id,audio}=active;
      // End the live connection instead of buffering an indefinitely growing feed.
      stop('',{id,state:'Pauze'});
    } else if (held) play(held.id);
  }
  function refresh() {
    const item=active||held;
    now.hidden = !item;
    mini.hidden = !item || dialog.open;
    renderSound();
    if (!item) return;
    star.textContent = favorites.has(item.id) ? 'Verwijder favoriet' : 'Bewaar favoriet';
    mute.hidden = !active || level===0;
    mute.textContent = active?.audio.muted ? 'Geluid aan' : 'Dempen';
    hold.textContent=miniHold.textContent=active?'Pauze':held.failed?'Opnieuw':'Hervat';
    mini.dataset.live=String(item.state==='Live' && !silenced && level>0);
    const expand=mini.firstElementChild;
    const label=name(item.id);
    const state=!active?item.state:level===0?(adjustable?'Gedempt · 0%':'Gedempt'):silenced?'Gedempt':item.state;
    expand.replaceChildren();
    node('b',expand,label);
    node('small',expand,state+' · Open');
    expand.setAttribute('aria-label','Open radio · '+label+' · '+state);
    if (!held?.failed) {
      status.replaceChildren();
      node('b',status,label);
      node('span',status,state);
    }
  }
  function stop(message='',saved=null) {
    held=saved;
    clearTimeout(timeout);
    if (active) {
      const {audio} = active;
      active = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.remove();
    }
    status.textContent = message;
    refresh();
  }
  const retryDelays = [1000, 3000];
  function play(id, attempt=0) {
    if (!stations.has(id)) return;
    stop();
    const audio = node('audio',dialog);
    audio.hidden = true;
    setGain(audio);
    audio.addEventListener('volumechange',()=>{
      if(active?.audio!==audio)return;
      const next=adjustable?Math.round(audio.volume*100):level;
      if(next===level && audio.muted===(silenced||(!adjustable && level===0)))return;
      if(!adjustable && level===0 && !audio.muted){audio.muted=true;return}
      level=next;
      silenced=audio.muted;
      rememberSound();
      refresh();
    });
    audio.preload = 'none';
    active = {audio, id, state:'Verbinden…'};
    refresh();
    // Eén timer per speler. Stop, pauze en zenderwissels annuleren ook een geplande poging.
    let waiting=false, retrying=false;
    const finish = () => {
      if (active?.audio !== audio) return;
      const message = 'Geen verbinding met ' + name(id) + '. Probeer het opnieuw of kies een andere zender.';
      stop(message,{id,state:'Onderbroken',failed:true});
    };
    const fail = err => {
      if (active?.audio !== audio || retrying) return;
      if (document.hidden || attempt>=retryDelays.length || audio.error?.code===4 ||
          err?.name==='NotAllowedError' || err?.name==='NotSupportedError') {
        finish();
        return;
      }
      clearTimeout(timeout);
      retrying=true;
      active.state='Opnieuw verbinden…';
      refresh();
      timeout=setTimeout(()=>{
        if (active?.audio !== audio) return;
        if (document.hidden) finish();
        else play(id,attempt+1);
      },retryDelays[attempt]);
    };
    function wait() {
      if (active?.audio !== audio || waiting || retrying) return;
      waiting=true;
      active.state = 'Verbinden…';
      refresh();
      clearTimeout(timeout);
      timeout = setTimeout(fail,20000);
    }
    audio.addEventListener('playing',()=>{
      if (active?.audio !== audio || !waiting) return;
      // Soms herstelt de bestaande stream nog tijdens de wachttijd.
      clearTimeout(timeout);
      waiting=retrying=false;
      active.state = 'Live';
      refresh();
      // Een flapperende verbinding krijgt pas na 30 s stabiel afspelen nieuwe pogingen.
      if (attempt) timeout=setTimeout(()=>{attempt=0},30000);
    });
    audio.addEventListener('waiting',wait);
    audio.addEventListener('pause',()=>{
      if (active?.audio !== audio) return;
      if (audio.error || audio.ended) fail();
      else pauseOrResume();
    });
    audio.addEventListener('error',fail);
    audio.addEventListener('ended',fail);
    wait();
    const format = audio.canPlayType('audio/aac') ? '.aac' : '-high.mp3';
    audio.src = 'https://icecast.vrtcdn.be/' + id + format;
    audio.play().catch(fail);
  }
  function renderStations() {
    const scroll = list.scrollTop;
    list.replaceChildren();
    node('p',list,'Tik op een zender om rechtstreeks via VRT te luisteren. Kies Verkleinen om je huis te bedienen. Tik op de zendernaam in de balk om terug te keren. Na een pauze luister je weer live.');
    const ordered = [['Favorieten op dit toestel',[...favorites].map(id=>[id,name(id)])],...groups];
    for (const [title,items] of ordered) {
      const visible = title.startsWith('Favorieten') ? items : items.filter(([id])=>!favorites.has(id));
      if (!visible.length) continue;
      node('h3',list,title);
      const grid = node('div',list,'','ew-grid');
      for (const [id,label] of visible) {
        const channel = button(grid,label,()=>play(id));
        channel.dataset.station = id;
        channel.setAttribute('aria-label','Speel ' + name(id));
      }
    }
    list.scrollTop = scroll;
  }
  function launch(url) {
    // Pas bij de keuze een link maken, zodat de browser niets vooraf opzoekt.
    stop();
    const link = node('a',dialog);
    link.href = url;
    link.rel = 'noopener noreferrer';
    link.referrerPolicy = 'no-referrer';
    link.target = location.origin === 'https://appassets.androidplatform.net' ? '_self' : '_blank';
    link.click();
    link.remove();
  }
  function show(key) {
    current = key;
    renderSound();
    for (const item of dialog.querySelectorAll('[data-mode]')) {
      item.setAttribute('aria-pressed',String(item.dataset.mode === key));
    }
    list.replaceChildren();
    if (key === 'radio') renderStations();
    else {
      node('p',list,'Open de officiële website of app. De radio stopt zodra je een speler kiest. ' +
          (key === 'kijkradio' ? 'Studiobeeld is niet bij elk programma beschikbaar.' :
            'Je moet soms inloggen. Het aanbod kan per land verschillen.'));
      const grid = node('div',list,'','ew-grid ew-providers');
      for (const [label,hint,url] of players[key]) {
        const provider = button(grid,'',()=>launch(url));
        provider.dataset.provider = label;
        const text = node('span',provider);
        node('b',text,label);
        node('small',text,hint);
        provider.setAttribute('aria-label',label + ' extern openen. ' + hint);
      }
    }
    list.scrollTop = 0;
  }
  function open(key) {
    if (key === 'youtube') key = 'tv';
    if (!Object.hasOwn(labels,key)) return;
    if (!dialog) setup();
    show(key);
    if (!dialog.open) dialog.showModal();
    refresh();
  }
  window.portalMedia = Object.freeze({open});
})();
