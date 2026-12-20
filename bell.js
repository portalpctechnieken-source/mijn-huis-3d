// The wake lock applies only to the foreground page and is never persisted.
function wallScreen(){
  const button=document.getElementById('wallToggle'),note=document.getElementById('wallStatus');
  let wanted=false,lock=null,generation=0,pending=false;
  function paint(message,error=false){
    button.setAttribute('aria-pressed',String(wanted));
    button.textContent=wanted?'Wandstand uitzetten':'Wandstand aanzetten';
    note.textContent=message;note.dataset.warn=String(error);
  }
  function release(){
    ++generation;pending=false;
    const prev=lock;lock=null;
    if(prev&&!prev.released)prev.release().catch(()=>{});
  }
  async function request(){
    if(!wanted||pending||lock||document.hidden)return;
    const ver=++generation;pending=true;
    paint('Scherm actief houden…');
    try{
      const current=await navigator.wakeLock.request('screen');
      if(!wanted||ver!==generation||document.hidden){await current.release();return}
      if(current.released)throw Error();
      lock=current;
      current.addEventListener('release',()=>{
        if(lock!==current)return;
        lock=null;
        if(!document.hidden){wanted=false;paint('Wandstand onderbroken. Controleer de batterij en tik opnieuw op aanzetten.',true)}
        else paint('Gepauzeerd tot de app weer zichtbaar is.');
      },{once:true});
      paint('Wandstand actief. Houd de app zichtbaar.');
    }catch{
      if(ver===generation){wanted=false;paint('Scherm wakker houden lukt nu niet. Controleer energiebesparing en probeer opnieuw.',true)}
    }finally{if(ver===generation)pending=false}
  }
  if(!navigator.wakeLock?.request){
    button.disabled=true;paint('Wandstand is hier niet beschikbaar. Gebruik een recente versie van Safari of iOS en iPadOS 18.4 of hoger.',true);
    return;
  }
  button.onclick=()=>{
    wanted=!wanted;
    if(wanted)request();else {release();paint('Wandstand uit. De normale schermtijd geldt weer.')}
  };
  document.addEventListener('visibilitychange',()=>{
    if(!wanted)return;
    if(document.hidden){release();paint('Gepauzeerd tot de app weer zichtbaar is.')}
    else request();
  });
  window.addEventListener('pagehide',release);
  window.addEventListener('pageshow',request);
}

export function installBell({read,save,good,label,watch,tell}){
  wallScreen();
  const $=id=>document.getElementById(id);
  const sensor=$('bellSensor'),camera=$('bellCam'),kind=$('bellKind');
  let config=read('bell',{}),signals=[],cams=[],last=null,lastTrigger=0;
  let audio=null,armed=false,lastReady=null,visibleSince=0;
  function readyMessage(value,warning=false){
    $('bellStatus').textContent=value;
    $('bellStatus').dataset.warn=String(warning);
  }
  function configured(){
    return !!config.sensor&&!!config.cam;
  }
  function ready(){
    return configured()&&signals.some(s=>s.entity_id===config.sensor)&&cams.some(c=>c.entity_id===config.cam);
  }
  function prepare(){
    $('bellFilter').hidden=!sensor.value.startsWith('event.');
    const example=signals.find(s=>s.entity_id===sensor.value)?.attributes?.event_type;
    const hint=(example?'Laatst ontvangen · '+example+'. ':'')+'Laat alleen leeg als dit signaal uitsluitend bij aanbellen komt.';
    if($('kindHelp').textContent!==hint)$('kindHelp').textContent=hint;
  }
  function tone(test=false){
    try{
      if(test&&(!audio||audio.state==='closed')){
        const Audio=window.AudioContext||window.webkitAudioContext;
        if(!Audio)return false;
        audio=new Audio();
      }
      if(!audio||!armed||document.hidden)return false;
      if(audio.state!=='running')audio.resume().catch(()=>{});
      for(const [hz,delay] of [[740,0],[554,.2]]){
        const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+delay;
        osc.frequency.value=hz;
        gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.10,t+.02);
        gain.gain.exponentialRampToValueAtTime(.001,t+.31);
        osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.32);
      }
      return true;
    }catch{return false}
  }
  function arm(){
    armed=true;
    const played=tone(true);
    if(!played)window.PortalLog?.mark('BEL-01');
    readyMessage(played?'Bel actief. De app probeert ook de stem af te spelen. Gebruik zo nodig Persoon horen.':'Bel actief. Geen testtoon beschikbaar. Controleer het mediavolume.',!played);
  }
  function ring(test=false){
    if(!test)tone();
    const item=cams.find(c=>c.entity_id===config.cam);
    if(!good(item)){
      const message='De bel ging, maar de camera is niet beschikbaar.';
      readyMessage(message,true);tell(message);return;
    }
    watch(config.cam,true,test);
  }
  function reset(){
    armed=false;last=null;lastTrigger=0;
    audio?.close().catch(()=>{});audio=null;
    lastReady=null;
  }
  function off(){
    reset();config={};save('bell',config);
    sensor.value=camera.value=kind.value='';prepare();$('bellTestRow').hidden=true;
    readyMessage('Uit in de webapp. De melding van Home Assistant stel je apart in.');
  }
  sensor.onchange=()=>{
    kind.value=sensor.value===config.sensor?config.kind||'':'';
    prepare();
  };
  $('bellOff').onclick=off;
  $('bellSave').onclick=()=>{
    if(!sensor.value&&!camera.value){off();return}
    if(!sensor.value||!camera.value){readyMessage('Kies een drukknop én een camera.',true);return}
    config={sensor:sensor.value,cam:camera.value,kind:sensor.value.startsWith('event.')?kind.value.trim():''};
    save('bell',config);last=signals.find(x=>x.entity_id===config.sensor)||null;
    lastTrigger=0;lastReady=ready();$('bellTestRow').hidden=false;
    arm();
  };
  $('bellTest').onclick=()=>{
    if(!ready()){readyMessage('Kies een aangesloten bel en camera.',true);return}
    arm();ring(true);
  };
  function update(states){
    signals=states.filter(x=>/^(event|binary_sensor)\./.test(x.entity_id));
    cams=states.filter(x=>x.entity_id.startsWith('camera.'));
    $('bellOptions').hidden=!cams.length||!signals.length;
    $('bellMissing').hidden=!$('bellOptions').hidden;
    for(const [select,items,k] of [[sensor,signals,'sensor'],[camera,cams,'cam']]){
      const sig=JSON.stringify(items.map(s=>[s.entity_id,label(s)]));
      if(select.dataset.sig===sig)continue;
      const prev=select.options.length>1?select.value:config[k];
      const choices=items.map(s=>new Option(label(s)===s.entity_id?s.entity_id:label(s)+' · '+s.entity_id,s.entity_id));
      select.replaceChildren(new Option('Geen',''),...choices);
      select.value=items.some(s=>s.entity_id===prev)?prev:'';
      select.dataset.sig=sig;
      if(select===sensor&&prev===config.sensor&&kind.dataset.sensor!==prev){
        kind.value=config.kind||'';kind.dataset.sensor=prev;
      }
    }
    if(sensor.value.startsWith('event.')||!$('bellFilter').hidden)prepare();
    const ok=ready();
    if(ok!==lastReady){
      lastReady=ok;$('bellTestRow').hidden=!ok;
      if(ok&&!armed)readyMessage('Beeld staat klaar. Tik op Test beeld en geluid om het geluid voor deze sessie te activeren.');
      else if(!ok&&configured())readyMessage('De gekozen deurbel of camera is niet verbonden.',true);
    }
    const before=last,current=signals.find(x=>x.entity_id===config.sensor);
    last=current||null;
    // Never ring for a snapshot loaded during startup, reconnect or return to the app.
    if(!ok||!before||!good(current)||document.hidden||before.state===current.state)return;
    const isEvent=current.entity_id.startsWith('event.');
    const stamp=Date.parse(isEvent?current.state:current.last_changed);
    const now=Date.now();
    if(!Number.isFinite(stamp)||stamp>now+3000||stamp<now-15000||stamp<visibleSince||stamp<=lastTrigger+1500)return;
    if(isEvent){
      if(before.state==='unavailable')return;
      if(config.kind&&config.kind!==current.attributes.event_type)return;
      if(Number.isFinite(Date.parse(before.state))&&stamp<=Date.parse(before.state))return;
    }else if(before.state!=='off'||current.state!=='on')return;
    lastTrigger=stamp;ring();
  }
  // Keep the previous state. A fresh press immediately after resuming can precede
  // the next heartbeat, whereas queued events from the background are stale.
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)visibleSince=Date.now()});
  window.addEventListener('pagehide',reset);
  return {update,reset,isArmed:()=>armed};
}
