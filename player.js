// Alleen ha.js vraagt mediapaden en foto's op. Bewaar die nooit buiten de actieve speler.
export function createPlayer({ha,openDialog,put,label,good,states,isArmed=()=>false}){
  const $=id=>document.getElementById(id);
  const viewer=$('viewer'),video=$('video'),shot=$('snapshot');
  const audio=$('unmute'),pip=$('pip'),retry=$('retry');
  const camera=id=>states().find(c=>c.entity_id===id&&id.startsWith('camera.'));
  const status=text=>put('cameraState',text);
  const title=(cam,ring)=>put('cameraTitle',(ring?(viewer.classList.contains('testing')?'Testbel · ':'Er wordt aangebeld · '):'')+label(cam));
  const valid=s=>current===s&&viewer.open&&!document.hidden;
  const hasVideo=s=>valid(s)&&!s.photo&&s.source;
  let current=null;

  function clearPhoto(){
    shot.hidden=true;shot.onerror=null;shot.removeAttribute('src');
  }
  async function leavePip(){
    try{
      if(document.pictureInPictureElement===video)await document.exitPictureInPicture();
      else if(video.webkitPresentationMode==='picture-in-picture')video.webkitSetPresentationMode('inline');
    }catch{}
  }
  function clearVideo(){
    video.onplaying=video.ontimeupdate=video.onerror=video.onended=null;
    video.onvolumechange=video.onwaiting=video.onpause=video.onplay=null;
    void leavePip();
    audio.hidden=pip.hidden=video.hidden=true;
    video.muted=true;video.pause();video.removeAttribute('src');video.load();
  }
  function stop(){
    if(!current)return;
    const s=current;current=null;
    clearTimeout(s.health);clearTimeout(s.preview);
    clearPhoto();clearVideo();
    put('cameraTitle','Camera');status('');
  }
  function close(){
    stop();
    if(viewer.open)viewer.close();
  }
  function sync(){
    if(current&&(!valid(current)||!good(camera(current.id))))close();
  }
  viewer.addEventListener('close',()=>{if(!viewer.open)stop()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close()});
  window.addEventListener('pagehide',close);

  function muted(){return video.muted||video.volume===0}
  function soundButton(s){
    put('unmute',muted()?(s.ring?'Persoon horen':'Geluid aan'):'Dempen');
    audio.hidden=false;
  }
  function describe(s){
    if(!hasVideo(s))return;
    soundButton(s);
    if(s.blocked){status('Tik op afspelen in het beeld.');return}
    if(!s.playing)return;
    if(video.paused){status('Video gepauzeerd');return}
    if(s.buffering){status('Wachten op nieuw beeld…');return}
    status(muted()?'Live · geluid gedempt':'Live · geluid niet bevestigd');
  }
  async function play(s,withSound){
    if(!hasVideo(s))return;
    const turn=++s.turn;
    s.blocked=false;
    video.muted=!withSound;
    if(withSound&&video.volume===0){try{video.volume=1}catch{}}
    soundButton(s);
    monitor(s);
    try{
      await video.play();
      if(hasVideo(s)&&s.turn===turn)describe(s);
    }catch(error){
      if(!hasVideo(s)||s.turn!==turn)return;
      if(error.name==='NotAllowedError'){
        if(withSound)return play(s,false);
        s.blocked=true;
        clearTimeout(s.health);clearTimeout(s.preview);clearPhoto();describe(s);
      }else if(error.name!=='AbortError')failed(s);
    }
  }
  audio.onclick=()=>{
    const s=current;
    if(!s||!hasVideo(s))return;
    if(muted()||video.paused||s.blocked)void play(s,true);
    else{++s.turn;video.muted=true;describe(s)}
  };
  pip.onclick=async()=>{
    const s=current;
    if(!s||!hasVideo(s)||!s.playing)return;
    try{
      if(document.pictureInPictureElement===video||video.webkitPresentationMode==='picture-in-picture')await leavePip();
      else if(document.pictureInPictureEnabled&&video.requestPictureInPicture)await video.requestPictureInPicture();
      else video.webkitSetPresentationMode('picture-in-picture');
      if(!current||(current===s&&!hasVideo(s)))void leavePip();
    }catch{if(hasVideo(s))status('Zwevend beeld is hier niet beschikbaar.')}
  };

  function monitor(s){
    // Vernieuw een vastgelopen sessie één keer. Een bewuste pauze blijft gerespecteerd.
    clearTimeout(s.health);
    if(!s.blocked)s.health=setTimeout(()=>failed(s),s.playing?14000:24000);
  }
  function progress(s){
    if(!hasVideo(s)||video.paused||video.readyState<2||!video.videoWidth)return;
    if(s.playing&&s.position===video.currentTime)return;
    s.position=video.currentTime;
    const refresh=!s.playing||s.buffering||s.blocked;
    s.playing=true;s.buffering=s.blocked=false;
    monitor(s);
    if(!refresh)return;
    clearTimeout(s.preview);clearPhoto();
    try{
      pip.hidden=!(document.pictureInPictureEnabled&&video.requestPictureInPicture||
        video.webkitSetPresentationMode&&video.webkitSupportsPresentationMode?.('picture-in-picture'));
    }catch{pip.hidden=true}
    describe(s);
  }

  async function photo(s){
    if(!valid(s)||s.busy||s.playing||s.blocked)return;
    s.busy=true;
    let received=false;
    try{
      const data=await ha.thumbnail(s.id);
      if(!valid(s)||s.playing||s.blocked)return;
      shot.onerror=()=>{
        if(!valid(s)||s.playing)return;
        clearPhoto();
        status(s.photo?'Foto niet leesbaar. Probeer opnieuw.':'Video laden…');
      };
      shot.src=data;shot.hidden=false;received=true;
      const time=new Date().toLocaleTimeString('nl-BE');
      status('Foto ontvangen om '+time+' · '+(s.photo?'zonder geluid':'video laden…'));
    }catch{
      if(valid(s)&&s.photo){
        window.PortalLog?.mark('CAM-02');
        clearPhoto();status('Geen camerabeeld ontvangen. Controleer Home Assistant en tik op Opnieuw.');
      }
    }finally{
      s.busy=false;
      if(received&&valid(s)&&s.photo)s.preview=setTimeout(()=>photo(s),5000);
    }
  }
  function failed(s){
    if(!valid(s)||s.photo)return;
    window.PortalLog?.mark('CAM-01');
    if(s.source&&!s.second){
      // De huidige stream kan verlopen zijn. Behoud ook een handmatig gekozen demping.
      return start(s.id,s.ring,true,!muted());
    }
    s.photo=true;s.playing=s.blocked=false;
    clearTimeout(s.preview);clearTimeout(s.health);
    clearVideo();
    status(shot.hidden?'Geen video beschikbaar. Camerafoto ophalen…':'Foto zonder geluid · vernieuwen…');
    void photo(s);
  }
  async function start(id,ring,second=false,restoreSound=false){
    const cam=camera(id);
    if(document.hidden||!good(cam)){sync();return}
    stop();
    const s=current={id,ring,second,turn:0,began:Date.now()};
    openDialog('viewer');
    title(cam,ring);
    status(second?'Video opnieuw verbinden…':'Video laden…');
    if(!video.canPlayType('application/vnd.apple.mpegurl')&&!video.canPlayType('application/x-mpegURL')){
      failed(s);return;
    }
    // Geef de stream voorrang. Een trage of mislukte foto mag de video niet vertragen.
    s.preview=setTimeout(()=>photo(s),450);
    try{
      const url=await ha.stream(id);
      if(!valid(s))return;
      if(!good(camera(id))){close();return}
      const audible=second&&!s.rangAgain?restoreSound:s.ring&&isArmed();
      video.hidden=false;video.playsInline=true;video.controls=true;
      video.defaultMuted=video.muted=!audible;
      video.disableRemotePlayback=true;
      video.onplaying=()=>{
        if(!hasVideo(s))return;
        s.blocked=false;s.buffering=true;
        progress(s);
      };
      video.ontimeupdate=()=>progress(s);
      video.onplay=()=>{if(hasVideo(s)){s.blocked=false;monitor(s)}};
      video.onwaiting=()=>{if(hasVideo(s)){s.buffering=true;describe(s)}};
      video.onpause=()=>{
        if(!hasVideo(s)||!video.paused||!s.playing)return;
        clearTimeout(s.health);describe(s);
      };
      video.onvolumechange=()=>describe(s);
      video.onerror=()=>{if(video.error)failed(s)};
      video.onended=()=>{if(video.ended)failed(s)};
      s.source=true;
      video.src=url;
      await play(s,audible);
    }catch{failed(s)}
  }
  function watch(id,ring=false){
    if(document.hidden||!good(camera(id))){sync();return}
    if(current?.id===id&&valid(current)){
      if(!ring)return;
      const s=current;
      title(camera(id),true);
      if(!s.photo){
        // Een tweede druk op de bel mag geen lopende verbinding onderbreken.
        s.ring=s.rangAgain=true;
        if(!s.source)return;
        soundButton(s);
        if(video.paused||(muted()&&isArmed()))return play(s,!muted()||isArmed());
        return;
      }
    }
    return start(id,ring);
  }
  retry.onclick=()=>{
    const s=current;
    if(!s||!valid(s)||!s.photo&&!s.blocked&&Date.now()-s.began<600)return;
    return start(s.id,s.ring);
  };
  return {watch,stop,sync};
}
