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
    star = button(now,'Bewaar favoriet',toggleFavorite);
    mute = button(now,'Dempen',()=>{
      active.audio.muted = !active.audio.muted;
      refresh();
    });
    button(now,'Stop',()=>stop(),'ew-stop');
    list = node('div', dialog, '', 'ew-list');
    mini = node('div',document.body,'','ew-mini');
    mini.id = 'ewMediaMini';
    mini.hidden = true;
    button(mini,'Radio',()=>open('radio'));
    button(mini,'Stop',()=>{ stop(); mini.hidden = true; },'ew-stop');
    dialog.addEventListener('close',refresh);
    window.addEventListener('pagehide',()=>stop());
  }
  function toggleFavorite() {
    const id = active.id;
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    try { localStorage.setItem(storage, JSON.stringify([...favorites])); } catch {}
    refresh();
    if (current === 'radio') renderStations();
  }
  function refresh() {
    now.hidden = !active;
    mini.hidden = !active || dialog.open;
    if (!active) return;
    star.textContent = favorites.has(active.id) ? 'Verwijder favoriet' : 'Bewaar favoriet';
    mute.textContent = active.audio.muted ? 'Geluid aan' : 'Dempen';
    mini.firstElementChild.textContent = (active.audio.muted ? 'Gedempt · ' : '♫ ') + name(active.id);
    status.replaceChildren();
    node('b',status,name(active.id));
    node('span',status,active.state);
  }
  function stop(message='') {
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
  function play(id) {
    if (!stations.has(id)) return;
    stop();
    const audio = node('audio',dialog);
    audio.hidden = true;
    audio.preload = 'none';
    active = {audio, id, state:'Verbinden…'};
    refresh();
    const fail = () => {
      if (active?.audio !== audio) return;
      const message = 'Geen verbinding met ' + name(id) + '. Probeer het opnieuw of kies een andere zender.';
      stop(message);
      if (!dialog.open) {
        mini.firstElementChild.textContent = 'Radio onderbroken';
        mini.hidden = false;
      }
    };
    function wait() {
      if (active?.audio !== audio) return;
      active.state = 'Verbinden…';
      refresh();
      clearTimeout(timeout);
      timeout = setTimeout(fail,20000);
    }
    audio.addEventListener('playing',()=>{
      if (active?.audio !== audio) return;
      clearTimeout(timeout);
      active.state = 'Live';
      refresh();
    });
    audio.addEventListener('waiting',wait);
    audio.addEventListener('pause',()=>{
      if (active?.audio === audio) stop('Radio gepauzeerd. Kies de zender om opnieuw te luisteren.');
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
    node('p',list,'Tik op een zender om rechtstreeks via VRT te luisteren. De radio speelt verder als je dit venster sluit.');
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
