import {createHA} from './ha.js';
import {installEnergy} from './energy.js';
const $=id=>document.getElementById(id);
const paths={
 house:'M3 10 12 3 21 10V21H15V14H9V21H3Z',plug:'M8 3V8M16 3V8M5 8H19V12A7 7 0 0 1 5 12ZM12 19V22',
 settings:'M4 7H9M13 7H20M4 17H13M17 17H20M13 7A2 2 0 1 1 9 7 2 2 0 1 1 13 7M17 17A2 2 0 1 1 13 17 2 2 0 1 1 17 17',
 cam:'M3 6H14V18H3ZM14 10 21 6V18L14 14',bolt:'M14 2 4 14H11L10 22 20 9H13Z',
 dots:'M4 12h.2M12 12h.2M20 12h.2',sun:'M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12A5 5 0 1 1 7 12 5 5 0 1 1 17 12',
 moon:'M21 13A9 9 0 1 1 11 3 8 8 0 0 0 21 13Z',cube:'M3 7 12 2 21 7V17L12 22 3 17ZM3 7 12 12 21 7M12 12V22',
 photo:'M3 4H21V20H3ZM3 16 8 11 13 16 16 13 21 18M16 8h.1',
 reset:'M4 4V10H10M4 10A8.5 8.5 0 1 1 5 17',expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
 link:'M8 16 16 8M12 6 14 4A4.3 4.3 0 1 1 20 10L18 12M6 12 4 14A4.3 4.3 0 1 0 10 20L12 18',
 right:'M9 5 16 12 9 19',heat:'M9 14V5A3 3 0 0 1 15 5V14A5 5 0 1 1 9 14M12 10V18M18 6H21M18 10H20',
 light:'M9 17V15C1 9 7 3 12 3S23 9 15 15V17ZM10 21H14',
 wallet:'M19 8V4H5A2 2 0 0 0 5 8H21V20H5A2 2 0 0 1 3 18V6M21 12H15V16H21',
 list:'M10 6H21M10 12H21M10 18H21M3 6L4 7 6 4M3 12L4 13 6 10M3 18L4 19 6 16',
 calendar:'M3 5H21V21H3ZM8 3V7M16 3V7M3 10H21M8 15H10',
 share:'M12 15V2M7 7 12 2 17 7M6 11H3V21H21V11H18',close:'M6 6 18 18M6 18 18 6',plus:'M4 12H20M12 4V20'
};
function icon(k){
  const n=document.createElementNS('http://www.w3.org/2000/svg','svg');
  for(const [a,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':k==='dots'?4:1.75,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))n.setAttribute(a,v);
  const p=document.createElementNS(n.namespaceURI,'path');p.setAttribute('d',paths[k]);n.append(p);return n;
}
for(const v of document.querySelectorAll('[data-icon]'))v.prepend(icon(v.dataset.icon));
const put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};
function el(tag,txt='',cls=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function tell(msg){
  clearTimeout(tell.timer);put('notice',msg);$('notice').hidden=false;
  tell.timer=setTimeout(()=>$('notice').hidden=true,5500);
}
const prefix='mh.ios.home.v1.';
function read(key,def){try{return JSON.parse(localStorage.getItem(prefix+key))??def}catch{return def}}
function save(key,v){try{localStorage.setItem(prefix+key,JSON.stringify(v))}catch{tell('Opslaan lukt niet. Controleer je browseropslag.')}}
let mode=read('mode','day'),page='home',model,photo=read('photo',false),power=null,night=false;
let status='offline',states=[],sensorConfig=read('bell',{}),lastEvent='',doorTone;
const ha=createHA({onStatus:connection,onStates:update});
function sizing(){
  $('photo').hidden=!photo;$('scene').hidden=photo;
  $('model').setAttribute('aria-pressed',String(!photo));$('flat').setAttribute('aria-pressed',String(photo));
  $('resetView').hidden=photo||!model?.available;
  model?.setActive(!photo&&page==='home'&&!document.hidden);
}
async function loadModel(){
  sizing();
  if(!photo&&!model){
    try{const h=await import('./house.js');model??=h.mountHouse($('scene'));model.setNight(night);model.setPower(power)}
    catch{photo=true;tell('3D is hier niet beschikbaar. De huisfoto wordt getoond.')}
    if(!model?.available){photo=true;$('model').disabled=true}
    sizing();
  }
}
function appearance(){
  const d=new Date();night=mode==='night'||mode==='auto'&&(d.getHours()>=21||d.getHours()<7);
  document.body.classList.toggle('night',night);model?.setNight(night);
  for(const b of document.querySelectorAll('[data-theme]'))b.setAttribute('aria-pressed',String(b.dataset.theme===(night?'night':'day')));
  put('today',d.toLocaleDateString('nl-BE',{day:'numeric',month:'long',weekday:'long'}));
  put('houseTitle',read('name','Mijn woning'));
}
function expand(on){
  document.body.classList.toggle('expanded',on);
  const b=$('wideView');b.replaceChildren(icon(on?'close':'expand'));b.setAttribute('aria-label',on?'Verkleinen':'Vergroten');
}
function go(next){
  if(!$(next)?.classList.contains('view'))return;
  expand(false);page=next;
  for(const v of document.querySelectorAll('.view'))v.hidden=v.id!==next;
  for(const b of document.querySelectorAll('#tabs button'))if(b.dataset.go===next)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  sizing();window.scrollTo(0,0);
}
function openDialog(id){
  if($(id).open)return;
  for(const a of document.querySelectorAll('dialog[open]'))a.close();
  if(id==='settings'){$('homeName').value=$('houseTitle').textContent;$('mode').value=mode}
  $(id).showModal();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.open)openDialog(b.dataset.open);
  if(b.dataset.go)go(b.dataset.go);
  if(b.hasAttribute('data-close'))b.closest('dialog').close();
  if(b.dataset.theme){mode=b.dataset.theme;save('mode',mode);appearance()}
});
$('wideView').onclick=()=>expand(!document.body.classList.contains('expanded'));
$('resetView').onclick=()=>model?.reset();
$('flat').onclick=()=>{photo=true;save('photo',photo);sizing()};
$('model').onclick=()=>{photo=false;save('photo',photo);loadModel()};
$('preferences').onsubmit=e=>{
  e.preventDefault();save('name',$('homeName').value.trim()||'Mijn woning');mode=$('mode').value;save('mode',mode);appearance();$('settings').close();
};
const energy=installEnergy($('energy'),{onChange:r=>{
  put('power',r.power);put('cost',r.cost);
  power=r.power==='—'?null:parseFloat(r.power.replace(/[^0-9,]/g,'').replace(',','.'))*(r.power.includes('terug')?-1:1);
  model?.setPower(Number.isFinite(power)?power:null);
  $('alert').hidden=!r.alert;$('alert').firstElementChild.textContent=r.alert;
}});
function connection(s){
  status=s.state;
  const online=status==='online',busy=status==='connecting';
  const label={online:'Verbonden',connecting:'Verbinden',offline:'Koppelen',error:'Opnieuw'};
  $('linkStatus').classList.toggle('online',online);$('linkStatus').lastElementChild.textContent=label[status];
  $('invitation').hidden=online;$('loginForm').hidden=online||busy;$('logout').hidden=!online&&!busy;
  put('authText',s.message||'Kies je Home Assistant.');
  if(online&&$('connect').open)$('connect').close();
  if(!online){if($('viewer').open)$('viewer').close();lastEvent='';update([])}
  if(status==='error'&&!$('connect').open)openDialog('connect');
}
$('loginForm').onsubmit=async e=>{
  e.preventDefault();try{await ha.login($('address').value.trim())}catch(err){put('authText',err.message)}
};
$('logout').onclick=async()=>{await ha.logout();$('address').value=''};
const label=s=>s.attributes.friendly_name||s.entity_id;
const good=s=>!!s&&!['unavailable','unknown'].includes(s.state);
function noItems(id,n,empty){
  const v=$(id).querySelector('.empty');
  const text=status==='online'?(n?'':empty):'Verbind je eigen Home Assistant voor actuele gegevens.';
  if(v.dataset.text===text)return;
  v.dataset.text=text;v.replaceChildren();
  if(text)v.append(document.createTextNode(text));
  if(status!=='online'){const b=el('button','Home Assistant koppelen','secondary');b.dataset.open='connect';v.append(b)}
}
function card(item){
  const id=item.entity_id,a=item.attributes,cam=id.startsWith('camera.'),climate=id.startsWith('climate.');
  const c=el('div','','panel device'+(climate?' climate':'')),n=el('div','','name');
  const desc=el('small');n.append(el('b',label(item)),desc);c.append(n);
  if(climate){
    const unit=a.unit_of_measurement||'°';
    desc.textContent=good(item)?[Number.isFinite(a.current_temperature)?'Nu '+a.current_temperature+' '+unit:'',Number.isFinite(a.temperature)?'Ingesteld op '+a.temperature+' '+unit:'',item.state==='off'?'Uit':''].filter(Boolean).join(' · ')||'Geen temperatuur':'Niet beschikbaar';
    if(good(item)&&Number.isFinite(a.temperature)&&Number.isFinite(a.min_temp)&&Number.isFinite(a.max_temp)&&((a.supported_features??1)&1)){
      const form=el('form','','inline'),input=el('input'),b=el('button','Instellen','primary');
      Object.assign(input,{type:'number',step:String(a.target_temp_step||'any'),min:a.min_temp,max:a.max_temp,value:a.temperature,required:true});
      input.setAttribute('aria-label','Gewenste temperatuur voor '+label(item));
      form.onsubmit=async e=>{e.preventDefault();const val=input.valueAsNumber;
        if(!confirm(label(item)+' instellen op '+val+' '+unit+'?'))return;
        await command(b,()=>ha.setTemperature(id,val));
      };form.append(input,b);c.append(form);
    }
  }else{
    const b=el('button',cam?'Bekijken':item.state==='on'?'Zet uit':'Zet aan','switch '+(item.state==='on'?'primary':'secondary'));
    desc.textContent=!good(item)?'Niet beschikbaar':cam?'Camera':item.state==='on'?'Aan':'Uit';
    b.disabled=!good(item)||!cam&&!['on','off'].includes(item.state);
    b.onclick=()=>cam?watch(id):command(b,()=>ha.setPower(id,item.state!=='on'));c.append(b);
  }
  return c;
}
async function command(b,run){
  b.disabled=true;
  try{await run();tell('Opdracht verzonden. De stand volgt uit Home Assistant.')}
  catch{tell('Opdracht niet bevestigd. Controleer Home Assistant.')}
  finally{if(b.isConnected)b.disabled=false}
}
function rows(id,items){
  const list=$(id);
  const sig=JSON.stringify(items.map(s=>[s.entity_id,s.state,s.attributes]));
  if(list.dataset.sig===sig||items.length&&list.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;
  list.dataset.sig=sig;list.replaceChildren(...items.map(card));
}
function update(next){
  states=next;
  energy.update(states);
  const devices=states.filter(x=>/^(light|climate|switch)\./.test(x.entity_id)),cams=states.filter(x=>x.entity_id.startsWith('camera.'));
  const lights=devices.filter(x=>x.entity_id.startsWith('light.')&&good(x));
  const inside=devices.find(x=>x.entity_id.startsWith('climate.')&&good(x)&&Number.isFinite(x.attributes.current_temperature));
  put('inside',inside?String(inside.attributes.current_temperature).replace('.',',')+' '+(inside.attributes.unit_of_measurement||'°'):'—');
  put('lights',lights.length?lights.filter(x=>x.state==='on').length+' van '+lights.length+' aan':'—');
  noItems('devices',devices.length,'Geen lampen, schakelaars of thermostaten gevonden.');
  noItems('cameras',cams.length,'Geen camera’s gevonden.');
  noItems('energy',1,'');
  rows('deviceList',devices);rows('cameraList',cams);
  door(cams);
}
let ticket=0,currentCam='',timer;
const video=$('video'),viewer=$('viewer'),shot=$('snapshot');
function stop(){
  ticket++;clearTimeout(timer);video.onplaying=video.onerror=video.onended=null;video.pause();video.removeAttribute('src');video.load();
  video.hidden=shot.hidden=$('pip').hidden=$('unmute').hidden=true;shot.removeAttribute('src');
}
viewer.addEventListener('close',()=>{if(!viewer.open)stop()});
async function watch(id){
  const cam=states.find(x=>x.entity_id===id&&x.entity_id.startsWith('camera.'));
  if(!good(cam)||document.hidden)return;
  stop();currentCam=id;const key=ticket;
  const valid=()=>key===ticket&&viewer.open&&!document.hidden;
  openDialog('viewer');put('cameraTitle',label(cam));put('cameraState','Beeld ophalen…');
  let fallback=false;
  async function snapshot(){
    if(!valid())return;
    if(!fallback){
      fallback=true;clearTimeout(timer);video.onerror=video.onplaying=video.onended=null;video.pause();video.removeAttribute('src');video.load();
      video.hidden=$('unmute').hidden=$('pip').hidden=true;
      put('cameraState','Video niet beschikbaar. Camerafoto ophalen…');
    }
    try{
      const data=await ha.thumbnail(id);
      if(!valid())return;
      shot.src=data;shot.hidden=false;put('cameraState','Verversende foto · '+new Date().toLocaleTimeString('nl-BE')+' · zonder geluid');
      timer=setTimeout(snapshot,5000);
    }catch{if(valid()){shot.hidden=true;put('cameraState','Geen beeld ontvangen. Controleer de stream en de toegang in Home Assistant.')}}
  }
  if(!video.canPlayType('application/vnd.apple.mpegurl'))return snapshot();
  try{
    const url=await ha.stream(id);if(!valid())return;
    video.hidden=false;video.muted=true;
    video.onplaying=()=>{
      if(!valid()||fallback)return;
      clearTimeout(timer);put('cameraState','Live · '+label(cam));$('unmute').hidden=false;
      $('pip').hidden=!(document.pictureInPictureEnabled&&video.requestPictureInPicture||video.webkitSupportsPresentationMode?.('picture-in-picture'));
    };
    video.onerror=video.onended=snapshot;
    video.src=url;
    timer=setTimeout(snapshot,26000);
    try{await video.play()}catch(e){
      if(!valid()||fallback)return;
      if(e.name==='NotAllowedError'){clearTimeout(timer);put('cameraState','Tik op afspelen om de video te starten.')}
      else snapshot();
    }
  }catch{if(!fallback)snapshot()}
}
$('retry').onclick=()=>watch(currentCam);
$('unmute').onclick=async()=>{video.muted=!video.muted;try{await video.play()}catch{put('cameraState','Tik op afspelen in de video.')}};
video.onvolumechange=()=>put('unmute',video.muted?'Geluid aan':'Dempen');
$('pip').onclick=async()=>{
  try{
    if(document.pictureInPictureElement)await document.exitPictureInPicture();
    else if(document.pictureInPictureEnabled&&video.requestPictureInPicture)await video.requestPictureInPicture();
    else video.webkitSetPresentationMode(video.webkitPresentationMode==='picture-in-picture'?'inline':'picture-in-picture');
  }catch{put('cameraState','Zwevend beeld is hier niet beschikbaar.')}
};
function tone(test=false){
  try{
    if(test&&!doorTone)doorTone=new (window.AudioContext||window.webkitAudioContext)();
    if(!doorTone)return;
    if(test)doorTone.resume().catch(()=>{});
    for(const [f,d] of [[740,0],[554,.25]]){
      const o=doorTone.createOscillator(),v=doorTone.createGain(),t=doorTone.currentTime+d;
      o.frequency.value=f;v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(.12,t+.03);v.gain.exponentialRampToValueAtTime(.001,t+.6);
      o.connect(v);v.connect(doorTone.destination);o.start(t);o.stop(t+.62);
    }
  }catch{}
}
function door(cams){
  const sensors=states.filter(x=>/^(event|binary_sensor)\./.test(x.entity_id));
  $('bellOptions').hidden=!cams.length||!sensors.length;
  for(const [id,items,k] of [['bellSensor',sensors,'sensor'],['bellCam',cams,'cam']]){
    const select=$(id),sig=JSON.stringify(items.map(s=>[s.entity_id,label(s)]));
    if(select.dataset.sig===sig)continue;
    const was=select.dataset.sig&&select.options.length>1?select.value:sensorConfig[k];
    select.dataset.sig=sig;
    select.replaceChildren(new Option('Geen', ''),...items.map(s=>new Option(label(s),s.entity_id)));
    select.value=items.some(x=>x.entity_id===was)?was:'';
  }
  const sensor=sensors.find(s=>s.entity_id===sensorConfig.sensor);
  if(!good(sensor)){lastEvent='';return}
  const signal=sensor.state;
  const now=Date.now(),stamp=Date.parse(sensor.last_changed);
  const recent=Number.isFinite(stamp)&&now-stamp<15000&&stamp<=now+3000;
  if(lastEvent&&lastEvent!==signal&&recent&&!document.hidden&&
    (sensor.entity_id.startsWith('event.')||signal==='on'&&lastEvent==='off')){
    tone();watch(sensorConfig.cam);
  }
  lastEvent=signal;
}
$('bellSave').onclick=()=>{
  const sensor=$('bellSensor').value,cam=$('bellCam').value;
  if(sensor&&!cam||!sensor&&cam){put('bellStatus','Kies een signaal én een camera of zet beide op Geen.');return}
  sensorConfig={sensor,cam};save('bell',sensorConfig);
  const baseline=states.find(x=>x.entity_id===sensor);
  lastEvent=good(baseline)?baseline.state:'';
  if(sensor)tone(true);
  put('bellStatus',sensor?'Elke nieuwe gebeurtenis van dit signaal opent het beeld. Test de toon na opnieuw openen.':'Automatisch openen uit.');
};
function personal(k,formId){
  let items=read(k,[]);
  function draw(){
    save(k,items);const ul=$(k);ul.replaceChildren();
    if(!items.length){ul.append(el('li',k==='shopping'?'Je lijst is leeg.':'Nog geen afspraken.'));return}
    const now=Date.now();
    for(const item of items){
      const li=el('li','',''+(item.done?'done':''));
      const b=el('button','','round');b.append(icon('close'));b.setAttribute('aria-label','Verwijder '+item.text);
      b.onclick=()=>{items=items.filter(x=>x!==item);draw()};
      if(k==='shopping'){
        const check=el('input');check.type='checkbox';check.checked=!!item.done;check.setAttribute('aria-label',item.text);
        check.onchange=()=>{item.done=check.checked;draw()};li.append(check);
      }
      li.append(el('span',item.when?item.text+'\n'+new Date(item.when).toLocaleString('nl-BE',{dateStyle:'medium',timeStyle:'short'}):item.text),b);
      ul.append(li);
    }
  }
  $(formId).onsubmit=e=>{
    e.preventDefault();const f=e.currentTarget,fields=f.elements;
    const text=fields.namedItem('name').value.trim(),when=fields.namedItem('when')?.value;
    if(!text)return;
    items.push({text,when});if(when)items.sort((a,b)=>a.when.localeCompare(b.when));
    f.reset();draw();
  };
  if(k==='agenda')setInterval(()=>{
    if(document.hidden)return;
    const near=items.find(a=>!a.notified&&Date.now()>=+new Date(a.when)&&Date.now()-new Date(a.when)<60000);
    if(near){tell('Nu · '+near.text);near.notified=true;draw()}
  },10000);
  draw();
}
$('clear').onclick=async()=>{
  if(!confirm('Lokale instellingen, verbinding, agenda en boodschappen van deze webapp wissen?'))return;
  energy.reset();await ha.logout();
  try{for(const k of Object.keys(localStorage))if(k.startsWith(prefix))localStorage.removeItem(k)}catch{}
  location.replace(new URL('./',import.meta.url));
};
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){lastEvent='';if(viewer.open)viewer.close()}
  appearance();sizing();
});
window.addEventListener('pagehide',stop);
appearance();setInterval(appearance,60000);
personal('shopping','shopForm');personal('agenda','planForm');
update([]);loadModel();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
ha.resume().catch(()=>connection({state:'error',message:'Aanmelden mislukt. Start opnieuw vanuit Safari.'}));
