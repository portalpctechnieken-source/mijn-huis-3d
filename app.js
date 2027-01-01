// PortalPC scoped controller setup 3.2
// PortalPC selected media players 3.2
// PortalPC camera recovery 3.2
import {createHA} from './ha.js';
import {createPlayer} from './player.js';
import {installBell} from './bell.js';
import {installEnergy} from './energy.js';
const $=id=>document.getElementById(id);
const paths={
 bell:'M5 10A7 7 0 0 1 19 10V14L21 17H3L5 14ZM10 21H14M12 2V3',lock:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17',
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
function save(key,v){try{localStorage.setItem(prefix+key,JSON.stringify(v))}catch{window.PortalLog?.mark('DATA-01');tell('Opslaan lukt niet. Controleer je browseropslag.')}}
let mode=read('mode','day'),page='home',model,photo=read('photo',false),power=null,night=false;
let status='offline',states=[];
const ha=createHA({onStatus:connection,onStates:update});
// Public tools receive minimal observations. Never expose raw HA attributes or retain a previous connection.
const toolPrivate=/(?:password|passwd|wachtwoord|passcode|secret|geheim|private|prive|token|credential|api[ _-]?key|sleutel|cookie|(?:^|[^a-z0-9])(?:code|pin|pincode|key|otp|totp|auth|ssid|url|uri|email|address|adres|barcode|qr)(?:$|[^a-z0-9])|https?:|:\/\/|www\.|[\x00-\x1f<>@\\])/i;
const toolValue=/^(?:[+-]?(?:[0-9]{1,18}(?:\.[0-9]{1,18})?|\.[0-9]{1,18})(?:e[+-]?[0-9]{1,3})?|on|off|open|closed|active|inactive|online|offline|available|unavailable|unknown|idle|busy|pending|paused|printing|preparing|slicing|heating|cooling|running|stopped|ready|working|standby|waiting|starting|finishing|finished|complete|completed|done|failed|error|fault|cancelled|canceled|success|ok|normal|warning|critical|sleeping|connected|disconnected|charging|discharging|charged|not_charging|full|empty|low|high|importing|exporting|producing|consuming|home|away|aan|uit|bezig|gereed|klaar|verbonden|actief|inactief|gepauzeerd|gestopt|fout|laden|ontladen|vol|leeg)$/i;
const toolUnit=/^[a-zA-Z0-9°µμ²³€£$¥Ω·%‰\/ .^*_-]{1,20}$/;
const toolRows=new Map();
let toolFreshUntil=0,toolExpiry=0;
function toolNotify(){window.dispatchEvent(new Event('huis-sources'))}
function toolClear(){
  clearTimeout(toolExpiry);toolFreshUntil=0;toolRows.clear();toolNotify();
}
function toolActive(){
  return !!window.huisToolScope()&&!document.hidden&&Date.now()<toolFreshUntil;
}
function toolRead(row){
  const id=row?.entity_id,state=row?.state;
  if(typeof id!=='string'||!/^(sensor|binary_sensor|event|camera|climate|light|switch|media_player)\.[a-z0-9_]{1,240}$/.test(id))return;
  toolRows.delete(id);
  const kind=id.split('.')[0];
  const label=row.attributes?.friendly_name,measure=row.attributes?.unit_of_measurement;
  const name=typeof label==='string'&&label.trim()&&label.length<=100?label.trim():id;
  const unit=kind==='sensor'&&typeof measure==='string'&&toolUnit.test(measure)?measure:'';
  if(typeof state!=='string'||state.length>48||[id,name,state,unit].some(v=>toolPrivate.test(v)))return;
  if(kind==='event'){
    if(!['unknown','unavailable'].includes(state)&&!(
      /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(state)&&Number.isFinite(Date.parse(state))))return;
  }else if(kind==='media_player'){
    if(!['playing','paused','idle','on','off','buffering','standby','unknown','unavailable'].includes(state))return;
  }else if(kind==='sensor'){
    if(!toolValue.test(state))return;
  }else if(!/^(on|off|unavailable|unknown|idle|streaming|recording|heat|auto|cool|heat_cool|fan_only|dry)$/.test(state))return;
  toolRows.set(id,{id,name,state,unit,kind});
}
function toolRefresh(rows){
  if(document.hidden||!window.huisToolScope())return toolClear();
  toolRows.clear();
  for(const row of rows)toolRead(row);
  clearTimeout(toolExpiry);
  toolFreshUntil=Date.now()+60000;
  toolExpiry=setTimeout(toolClear,60000);
  toolNotify();
}
window.huisToolSources=()=>toolActive()?Array.from(toolRows.values(),item=>({...item})):[];
window.huisToolSelected=id=>toolActive()&&toolRows.has(id)&&toolChosen(id);
function toolTarget(id,scope,camera){
  if(!toolActive()||window.huisToolScope()!==scope)throw Error('Controleer eerst de verbinding met je woning.');
  const item=toolRows.get(id);
  if(!item||!(camera?item.kind==='camera':['switch','light'].includes(item.kind)))
    throw Error('Kies een apparaat van het juiste type.');
  if(!toolChosen(id))throw Error(camera?'Voeg deze camera eerst toe aan je camera’s.':'Kies dit apparaat eerst bij Koppelingen.');
  if(camera?['unknown','unavailable'].includes(item.state):!['on','off'].includes(item.state))
    throw Error('Dit apparaat is momenteel niet beschikbaar.');
}
window.huisToolAudio=async(id,service,scope=window.huisToolScope())=>{
  if(!toolActive()||window.huisToolScope()!==scope)throw Error('Controleer eerst de verbinding met je woning.');
  const player=toolRows.get(id);
  if(player?.kind!=='media_player'||!['media_play','media_pause'].includes(service))
    throw Error('Kies een mediaspeler en een geldige opdracht.');
  if(!toolChosen(id))throw Error('Sta de mediaspeler eerst toe bij Koppelingen.');
  if(['unknown','unavailable'].includes(player.state))throw Error('Deze mediaspeler is niet beschikbaar.');
  await toolAudio(id,service,scope);
  if(!toolActive()||window.huisToolScope()!==scope||!toolChosen(id))
    throw Error('Verbinding gewijzigd. Controleer de stand in Home Assistant.');
};
window.huisPairIP32=async(kind,ip,expectedScope)=>{
  try{
    if(!toolActive()||!expectedScope||expectedScope!==toolScope)return 'failed';
    const result=await ha.pairIP32(kind,ip,expectedScope);
    return toolActive()&&expectedScope===toolScope?result:'failed';
  }catch{return 'failed'}
};
window.huisToolCamera=async(id,scope=window.huisToolScope())=>{
  toolTarget(id,scope,true);
  await watch(id);
};
window.huisToolSwitch=async(id,on,scope=window.huisToolScope())=>{
  toolTarget(id,scope,false);
  if(typeof on!=='boolean')throw Error('Kies aan of uit.');
  await toolPower(id,on,scope);
  if(window.huisToolScope()!==scope||!toolActive())throw Error('Verbinding gewijzigd. Controleer de stand in Home Assistant.');
};
let toolScope='';
window.huisToolScope=()=>toolScope;
function toolChosen(id){
  if(id.startsWith('media_player.'))return audioSelection().includes(id);
  // The Apple app exposes every accessible lamp and switch in Apparaten. Cameras require a pin.
  return /^(light|switch)\./.test(id)||Object.prototype.hasOwnProperty.call(pins,id);
}
function toolPower(id,on){return ha.setPower(id,on)}
function toolAudio(id,service){return ha.setAudio(id,service)}
function audioSelection(){
  const ids=toolScope&&read('audioSelection.'+toolScope,[]);
  return Array.isArray(ids)?ids.filter(k=>typeof k==='string'&&/^media_player\.[a-z0-9_]{1,240}$/.test(k)):[];
}
const audioOptions=el('section','','panel');
audioOptions.hidden=true;
$('logout').before(audioOptions);
function audioChoices(){
  const rows=window.huisToolSources().filter(x=>x.kind==='media_player');
  const selected=audioSelection(),scope=toolScope;
  const sig=JSON.stringify([scope,rows.map(x=>[x.id,x.name]),selected]);
  if(audioOptions.audioSig===sig)return;
  audioOptions.audioSig=sig;
  audioOptions.hidden=!rows.length;
  audioOptions.replaceChildren();
  if(!rows.length)return;
  audioOptions.append(el('h3','Koppelingen · Mediaspelers'),
    el('p','Sta afspelen en pauzeren per speler toe op dit toestel.'));
  for(const item of rows){
    const button=el('button','','secondary');
    button.type='button';
    const enabled=selected.includes(item.id);
    button.setAttribute('aria-pressed',String(enabled));
    button.textContent=(enabled?'Toegestaan · ':'Toestaan · ')+item.name;
    button.onclick=()=>{
      if(!toolActive()||scope!==toolScope||!toolRows.has(item.id))return;
      const current=new Set(audioSelection());
      if(enabled)current.delete(item.id);else current.add(item.id);
      save('audioSelection.'+scope,[...current]);toolNotify();
    };
    audioOptions.append(button,el('small',item.id));
  }
}
window.addEventListener('huis-sources',audioChoices);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)toolClear();
  else if(status==='online')ha.refreshTools();
});

function sizing(){
  $('photo').hidden=!photo;$('scene').hidden=photo;
  $('model').setAttribute('aria-pressed',String(!photo));$('flat').setAttribute('aria-pressed',String(photo));
  $('resetView').hidden=photo||!model?.available;
  model?.setActive(!photo&&page==='home'&&!document.hidden);
}
async function loadModel(){
  sizing();
  if(!photo&&!model){
    try{const h=await import('./house.js');model??=h.mountHouse($('scene'),()=>{model?.dispose();model=null;loadModel()});model.setNight(night);model.setPower(power)}
    catch{photo=true;tell('3D is hier niet beschikbaar. De huisfoto wordt getoond.')}
    // Bij verlies van WebGL toont de scène de huisfoto en een nieuwe poging.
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
  if(status==='online')toolScope=s.cameraScope||'';
  else if(status!=='connecting')toolScope='';
  if(status==='error')window.PortalLog?.mark('HA-01');
  const online=status==='online',busy=status==='connecting';
  const label={online:'Verbonden',connecting:'Verbinden',offline:'Koppelen',error:'Opnieuw'};
  $('linkStatus').classList.toggle('online',online);$('linkStatus').lastElementChild.textContent=label[status];
  $('invitation').hidden=online;$('loginForm').hidden=online||busy;$('logout').hidden=!online&&!busy;
  put('authText',s.message||'Kies je Home Assistant.');
  if(online){
    loadCameras(s.cameraScope);
    if($('connect').open)$('connect').close();
  }else{
    if($('cameraSetup').open)$('cameraSetup').close();
    cameraKey='';pins={};onlyMine=false;
    if(status==='error'||status==='offline')forgetCameraRequest();
  }
  if(!online){if(status!=='connecting'&&$('viewer').open)$('viewer').close();if(status!=='connecting')bell.reset();update([])}
  if(status==='error'&&!$('connect').open)openDialog('connect');
}
$('loginForm').onsubmit=async e=>{
  e.preventDefault();
  if(cameraRequest)try{sessionStorage.setItem(cameraContinue,String(Date.now()))}catch{}
  try{await ha.login($('address').value.trim())}catch(err){window.PortalLog?.mark('HA-01');put('authText',err.message)}
};
$('logout').onclick=async()=>{await ha.logout();window.PortalLog?.reset();$('address').value=''};
const original=s=>s.attributes.friendly_name||s.entity_id;
const label=s=>pins[s.entity_id]||original(s);
const good=s=>!!s&&!['unavailable','unknown'].includes(s.state);
const cameraContinue=prefix+'cameraContinue';
const setup=$('cameraSetup'),choice=$('cameraChoice'),alias=$('cameraAlias');
let pins={},onlyMine=false,cameraKey='',cameraRequest=false,editing='';
function forgetCameraRequest(){
  cameraRequest=false;
  try{sessionStorage.removeItem(cameraContinue)}catch{}
}
function loadCameras(scope){
  cameraKey='cameraSelection.'+scope;
  const saved=read(cameraKey,{});
  pins=Object.fromEntries(Object.entries(saved?.pins||{}).filter(([id,name])=>
    /^camera\.[a-z0-9_]+$/.test(id)&&typeof name==='string'&&name.length<=60));
  onlyMine=saved?.onlyMine===true&&Object.keys(pins).length>0;
  try{
    const age=Date.now()-Number(sessionStorage.getItem(cameraContinue));
    if(age>=0&&age<600000)cameraRequest=true;
    sessionStorage.removeItem(cameraContinue);
  }catch{}
}
const cameras=()=>states.filter(s=>s.entity_id.startsWith('camera.'));
const pinned=id=>Object.hasOwn(pins,id);
function showCameras(cams){
  const selected=cams.filter(s=>pinned(s.entity_id));
  const filtered=onlyMine&&selected.length>0;
  $('cameraFilters').hidden=!selected.length;
  $('cameraAll').setAttribute('aria-pressed',String(!filtered));
  $('cameraMine').setAttribute('aria-pressed',String(filtered));
  put('cameraMine','Mijn camera’s ('+selected.length+')');
  rows('cameraList',filtered?selected:cams);
}
function storeCameras(next,filter){
  if(!cameraKey||status!=='online')return;
  try{localStorage.setItem(prefix+cameraKey,JSON.stringify({pins:next,onlyMine:filter}))}
  catch{
    const msg='De keuze kon niet worden bewaard. Controleer je browseropslag.';
    if(setup.open){put('cameraProblem',msg);$('cameraProblem').hidden=false}else tell(msg);
    return;
  }
  pins=next;onlyMine=filter;
  if(setup.open)setup.close();
  showCameras(cameras());
  toolNotify();
  bell.update(states);
}
function cameraOptions(cams){
  const online=status==='online';
  const items=cams.filter(s=>editing?s.entity_id===editing:!pinned(s.entity_id));
  const canChoose=online&&items.length>0;
  $('cameraForm').hidden=!canChoose;
  $('cameraGuide').hidden=online&&!!cams.length;
  $('cameraConnect').hidden=online;
  $('cameraWaiting').hidden=!online||canChoose;
  if(online&&!canChoose)put('cameraWaiting',editing?'Deze camera is niet meer beschikbaar.':
    cams.length?'Alle camera’s staan al in Mijn camera’s. Kies Beheren om een naam te wijzigen of een camera uit je selectie te halen.':
    'Nog geen camera gevonden. Zodra Home Assistant een camera doorgeeft, verschijnt die hier.');
  const sig=JSON.stringify(items.map(s=>[s.entity_id,original(s)]));
  if(choice.dataset.sig===sig)return;
  choice.dataset.sig=sig;
  const selected=editing||choice.value;
  choice.replaceChildren(new Option('Selecteer een camera…',''));
  items.sort((a,b)=>String(original(a)).localeCompare(String(original(b)),'nl'));
  for(const s of items)choice.add(new Option(original(s)+' · '+s.entity_id,s.entity_id));
  choice.value=items.some(s=>s.entity_id===selected)?selected:'';
  choice.disabled=!!editing;
  choice.onchange();
}
function openCameraSetup(id=''){
  editing=id;
  put('cameraSetupTitle',id?'Camera beheren':'Camera toevoegen');
  put('cameraSave',id?'Naam opslaan':'Toevoegen aan Mijn camera’s');
  $('cameraRemove').hidden=!id;
  $('cameraProblem').hidden=true;
  choice.replaceChildren();delete choice.dataset.sig;
  cameraOptions(cameras());
  alias.value=id?pins[id]:'';
  openDialog('cameraSetup');
}
choice.onchange=()=>{
  const item=cameras().find(s=>s.entity_id===choice.value);
  alias.placeholder=item?original(item):'Bijvoorbeeld Voortuin';
  $('cameraSave').disabled=!item;
};
$('cameraAdd').onclick=()=>openCameraSetup();
$('cameraAll').onclick=()=>storeCameras(pins,false);
$('cameraMine').onclick=()=>storeCameras(pins,true);
$('cameraConnect').onclick=()=>{cameraRequest=true;openDialog('connect')};
$('connect').addEventListener('close',()=>{if(status!=='online')forgetCameraRequest()});
setup.addEventListener('close',()=>{if(!setup.open){alias.value='';choice.replaceChildren();editing=''}});
$('cameraForm').onsubmit=e=>{
  e.preventDefault();
  const id=editing||choice.value;
  if(!setup.open||!cameras().some(s=>s.entity_id===id))return;
  storeCameras({...pins,[id]:alias.value.trim()},editing?onlyMine:true);
};
$('cameraRemove').onclick=()=>{
  if(!editing||!pinned(editing))return;
  const next={...pins};delete next[editing];
  storeCameras(next,onlyMine&&Object.keys(next).length>0);
};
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
    if(cam){
      const selected=pinned(id);
      c.classList.toggle('pinned',selected);
      desc.textContent=(selected?'Mijn camera’s':'Home Assistant')+(good(item)?'':' · Niet beschikbaar');
      const edit=el('button',selected?'Beheren':'Toevoegen','manage');
      edit.setAttribute('aria-haspopup','dialog');
      edit.setAttribute('aria-label',edit.textContent+' · '+label(item));
      edit.onclick=()=>{
        openCameraSetup(selected?id:'');
        if(!selected){choice.value=id;choice.onchange()}
      };
      c.append(edit);
    }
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
  const sig=JSON.stringify(items.map(s=>[s.entity_id,s.state,s.attributes,pins[s.entity_id]]));
  if(list.dataset.sig===sig||items.length&&list.contains(document.activeElement)&&document.activeElement.tagName==='INPUT')return;
  list.dataset.sig=sig;list.replaceChildren(...items.map(card));
}
function update(next){
  states=next;
  if(status==='online')toolRefresh(states);
  else toolClear();
  energy.update(states);
  const devices=states.filter(x=>/^(light|climate|switch)\./.test(x.entity_id)),cams=states.filter(x=>x.entity_id.startsWith('camera.'));
  const lights=devices.filter(x=>x.entity_id.startsWith('light.')&&good(x));
  const inside=devices.find(x=>x.entity_id.startsWith('climate.')&&good(x)&&Number.isFinite(x.attributes.current_temperature));
  put('inside',inside?String(inside.attributes.current_temperature).replace('.',',')+' '+(inside.attributes.unit_of_measurement||'°'):'—');
  put('lights',lights.length?lights.filter(x=>x.state==='on').length+' van '+lights.length+' aan':'—');
  noItems('devices',devices.length,'Geen lampen, schakelaars of thermostaten gevonden.');
  noItems('cameras',cams.length,'Geen camera’s gevonden.');
  noItems('energy',1,'');
  rows('deviceList',devices);showCameras(cams);
  if(cameraRequest&&status==='online'){
    forgetCameraRequest();go('cameras');openCameraSetup();
  }else if(setup.open)cameraOptions(cams);
  player.sync();
  bell.update(states);
}
const player=createPlayer({ha,openDialog,put,label,good,states:()=>states,isArmed:()=>bell.isArmed()});
function watch(id,ring=false,test=false){
  $('viewer').classList.toggle('ringing',ring);
  $('viewer').classList.toggle('testing',test);
  return player.watch(id,ring);
}
const bell=installBell({read,save,good,label,watch,tell});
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
  appearance();sizing();
});
appearance();setInterval(appearance,60000);
personal('shopping','shopForm');personal('agenda','planForm');
update([]);loadModel();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
ha.resume().catch(()=>connection({state:'error',message:'Aanmelden mislukt. Start opnieuw vanuit Safari.'}));
