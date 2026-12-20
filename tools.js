// Public tools. Preferences belong only to this browser or WebView.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const apple=!!$('tabs')&&!!$('houseTitle'), start=apple?document.querySelector('#home .headline'):$('woningStart');
if(!start||$('port31'))return;
const prefix=apple?'mh.ios.home.v1.tools31.':'portalpc.tools31.';
let storageOK=true,frame=null;
function read(key,def){try{return JSON.parse(localStorage.getItem(prefix+key))??def}catch{return def}}
function save(key,d){try{localStorage.setItem(prefix+key,JSON.stringify(d));return true}catch{storageOK=false;return false}}
const scope=()=>window.huisToolScope?.()||'';
const signals=()=>window.huisToolSources?.()||[];
const txt=(n,v)=>{if(n.textContent!==v)n.textContent=v};
const metric=(name,u)=>name&&name!=='unknown'&&name!=='unavailable'?String(name).slice(0,40)+(u?' '+String(u).slice(0,16):''):'Geen meting';
const shapes={
 cam:'M3 6h12v12H3z M15 10l6-3v10l-6-3',
 bell:'M5 17h14l-2-4V9a5 5 0 0 0-10 0v4z M10 20q2 2 4 0M12 2v2',
 lamp:'M9 17h6c0-4 4-4 4-9A7 7 0 0 0 5 8c0 5 4 5 4 9zM10 21h4',
 device:'M4 3h16v16H4zM8 21h8M8 8h2m4 0h2M8 13h8',
 heat:'M14 13V5a3 3 0 0 0-6 0v8a5 5 0 1 0 6 0M11 16v-6m7-4h3m-3 4h2',
 bolt:'M13 2 4 14h7l-1 8 10-13h-8z',
 coin:'M17 5a8 8 0 1 0 0 14M3 10h11M3 14h10',
 graph:'M3 3v18h18M6 15l4-5 4 3 6-8',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 battery:'M3 6h16v12H3zM22 10v4M7 10v4m4-4v4',
 mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 11a7 7 0 1 0 14 0m-7 7v4',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
 list:'M4 5l2 2 3-4m3 3h9M4 12l2 2 3-4m3 3h9M4 19l2 2 3-4m3 3h9',
 home:'M2 11l10-8 10 8M5 10v11h14V10M10 21v-6h4v6',
 radio:'M3 8h18v13H3zM3 8l15-6M12 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0M15 13h3m-3 3h3',
 tv:'M2 4h20v14H2zM9 21h6M10 8v6l5-3z',
 cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10',
 server:'M3 4h18v6H3zM3 14h18v6H3zM6 7h1m-1 10h1',
 sensor:'M2 12h4l3-7 5 14 3-7h5',
 menu:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 add:'M12 4v16M4 12h16',tick:'M4 12l5 5L20 6',back:'M19 12H5m7-7-7 7 7 7',close:'M5 5l14 14M5 19 19 5'
};
const ico=k=>'<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[k]+'"/></svg>';
const groups=['Woning','Energie','Dagelijks','Media','Techniek'];
const data=[
 ['cam','Camera’s','Bekijk één of meer camera’s','cam',0],
 ['bell','Deurbel','Koppel beeld aan de belknop','bell',0],
 ['history','Beweging','Lokale gebeurtenissen en meldingen','clock',0],
 ['heat','Verwarming','Thermostaat via Home Assistant','heat',0],
 ['lights','Lampen en stekkers','Bedien je eigen apparaten','lamp',0],
 ['schedule','Lichtschema','Schakel een gekozen lamp op tijd','clock',0],
 ['google','Google Home','Opdrachten via de gekoppelde SDK','home',0],
 ['p1','P1-meter',apple?'Kies je meters in Home Assistant':'Stel je HomeWizard-meter in','bolt',1],
 ['tariffs','Tarieven','Stroom, gas en water','coin',1],
 ['budget','Maandbudget','Volg je kosten en je eigen grens','graph',1],
 ['solar','Zonnepanelen','Productie en opbrengst','sun',1],
 ['battery','Thuisbatterij','Laadniveau en vermogen','battery',1],
 ['alert','Piekmelding','Kies een stroomgrens','sensor',1],
 ['auto','Automatiseringen','Melding bij een gekozen meting','bolt',2],
 ['shop','Boodschappen','Maak je lijst en vink af','list',2],
 ['agenda','Agenda','Afspraken en herinneringen','clock',2],
 ['waste','Afvalkalender','Wekelijks of om de twee weken','list',2],
 ['voice','Spraakassistent','Spreek of typ je opdracht','mic',2],
 ['radio','Radio','Kies een livezender','radio',3],
 ['kijkradio','Kijkradio','Open de officiële studio’s','tv',3],
 ['tv','TV en YouTube','Open de speler van de aanbieder','tv',3],
 ['printer','3D-printer','Voortgang, temperatuur en camera','cube',4],
 ['server','Serverstatus','Volg je eigen computer of server','server',4],
 ['custom','Eigen sensoren','Stel je eigen meetpaneel samen','sensor',4],
 ['connect','Koppelingen','Verbind je eigen Home Assistant','device',4],
 ['check','Huiscontrole','Controleer de verbindingen','sensor',4],
 ['updates','Updates','Controleer de beschikbare versie','menu',4],
 ['help','Fout melden','Controleer het voorbeeld voor verzending','list',4]
].filter(([k])=>!apple||!['google','voice'].includes(k));
const lookup=k=>data.find(x=>x[0]===k);
let pins=read('pins',[]);pins=Array.isArray(pins)?[...new Set(pins.filter(k=>lookup(k)))]:[];
const box=document.createElement('dialog');box.id='tool31';box.setAttribute('aria-labelledby','toolTitle31');
box.innerHTML='<header><div><small>MIJN HUIS 3D &nbsp; / &nbsp; 3.1</small><h2 id="toolTitle31">Mijn tools</h2></div><button id="toolClose31" aria-label="Sluiten">'+ico('close')+'</button></header><div id="toolBody31"></div><div class="tFoot"><span id="toolNote31" role="status"></span><button id="toolDone31">Gereed</button></div>';
document.body.append(box);
const bar=document.createElement('div');bar.id='port31';if(apple)start.after(bar);else{
 start.append(bar);
 const logo=document.querySelector('header .logo');if(logo)logo.innerHTML=ico('home');
 const smoke=$('chimneySmoke');if(smoke){
 const msg=document.createElement('span');msg.id='gasNote31';msg.textContent='Gas actief';smoke.after(msg);
 const render=()=>{msg.hidden=smoke.hidden||getComputedStyle(smoke).display==='none'};
 new MutationObserver(render).observe(smoke,{attributes:true,attributeFilter:['hidden','style']});render();
 }
 if(matchMedia('(max-width:830px)').matches){$('wonSignal').querySelector('b').textContent='Signalen';$('wonVoice').querySelector('b').textContent='Spraak'}
}
let page='list',group=-1,query='';
const area=$('toolBody31');
const report=msg=>txt($('toolNote31'),storageOK?msg:'Opslaan is geblokkeerd. Wijzigingen gelden alleen in dit venster.');
const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b};
function paint(){
 bar.replaceChildren();
 const edit=btn('',library);edit.id='myTools31';edit.innerHTML=ico('menu')+(apple?'<span>Mijn tools</span>':'<span><b>Mijn tools</b><small>'+(pins.length?pins.length+' vastgezet':'Kies je favorieten')+'</small></span>')+ico('add');edit.setAttribute('aria-haspopup','dialog');bar.append(edit);
 const rail=document.createElement('div');rail.className='tPins';bar.append(rail);
 if(apple&&!pins.length){
  const n=btn('Kies wat je op je beginscherm wilt zien',library);n.className='pGuide';bar.append(n)
 }
 for(const k of pins){
  const [,title,,image]=lookup(k);const b=btn('',()=>open(k));b.innerHTML=ico(image)+'<span>'+title+'</span>';b.dataset.hue=lookup(k)[4];rail.append(b)
 }
}
function change(k){
 const row=lookup(k); if(!row)return;
 const on=pins.includes(k);
 pins=on?pins.filter(x=>x!==k):pins.concat(k);
 save('pins',pins);paint();drawCards();report(row[1]+(on?' verwijderd van je beginscherm.':' toegevoegd aan je beginscherm.'));
 $('toolCards31')?.querySelector('[data-pin="'+k+'"]')?.focus({preventScroll:true})
}
function drawCards(){
 const cards=$('toolCards31');cards.replaceChildren();
 for(const [k,n,desc,img,g] of data){
  const pinned=pins.includes(k);
  if(group>=0&&g!==group||group===-2&&!pinned||!(n+' '+desc).toLocaleLowerCase('nl').includes(query.toLocaleLowerCase('nl')))continue;
  const row=document.createElement('div');row.className='tCard';row.dataset.color=g;
  const b=btn('',()=>open(k));b.className='tOpen';b.innerHTML='<span class="tIcon">'+ico(img)+'</span><span><b>'+n+'</b><small>'+desc+'</small></span>';
  const add=btn('',()=>change(k));add.className='tPin';add.dataset.pin=k;add.setAttribute('aria-pressed',String(pinned));
  add.title=n+(pinned?' verwijderen van beginscherm':' toevoegen aan beginscherm');add.setAttribute('aria-label',add.title);add.innerHTML=ico(pinned?'tick':'add');
  row.append(b,add);cards.append(row)
 }
 if(!cards.children.length)cards.textContent=group===-2&&!pins.length?'Kies bij Alle tools een plusje om een favoriet toe te voegen.':'Geen resultaten. Kies een andere categorie of zoekterm.';
}
function library(){
 page='list';txt($('toolTitle31'),'Mijn tools');txt($('toolDone31'),'Gereed');report('Tik op + om een tool vast te zetten. Tik op de naam om hem te openen.');
 area.innerHTML='<label class="tSearch"><input type="search" placeholder="Zoek een tool" aria-label="Zoek een tool" autocomplete="off"></label><div class="tTags"></div><div id="toolCards31"></div>';
 const search=area.querySelector('input');search.value=query;search.oninput=()=>{query=search.value.trim();drawCards()};
 ['Mijn keuze','Alle tools',...groups].forEach((n,i)=>{
  const b=btn(n,()=>{group=i-2;for(const c of b.parentNode.children)c.setAttribute('aria-pressed',String(c===b));drawCards()});b.setAttribute('aria-pressed',String(group===i-2));area.querySelector('.tTags').append(b)
 });
 drawCards();if(!box.open)box.showModal();area.scrollTop=0
}
function detail(k){
 page=k;txt($('toolTitle31'),lookup(k)[1]);txt($('toolDone31'),'Mijn tools');report('');area.replaceChildren();if(!box.open)box.showModal();area.scrollTop=0
}
$('toolClose31').onclick=()=>box.close();$('toolDone31').onclick=()=>page==='list'?box.close():library();
box.onclose=()=>{if(!box.open){page='';query='';group=-1;area.replaceChildren()}};
const panelTypes={
 printer:['Printstatus','Voortgang','Resterende tijd','Spuitmond','Printbed','Filament','Camera'],
 server:['Status','Processor','Geheugen','Opslag','Temperatuur','Uptime'],
 battery:['Laadniveau','Vermogen','Status','Vandaag geladen','Vandaag ontladen'],
 solar:['Vermogen','Vandaag','Deze maand','Totaal'],
 custom:['Meting 1','Meting 2','Meting 3','Meting 4','Meting 5','Meting 6']
};
const line=(tag,text,c)=>{const e=document.createElement(tag);e.className=c||'';e.textContent=text;return e};
function portalLink(){box.close();if(apple)$('linkStatus')?.click();else $('haOpen')?.click()}
function srcPanel(k){
 detail(k);
 const home=scope(), key='sources.'+home+'.'+k, pref=read(key,{}), all=signals();
 area.append(line('p','Kies de waarden uit je eigen Home Assistant. Je kunt meerdere opstellingen bewaren. De koppeling is alleen bedoeld om gegevens te bekijken.','tDesc'));
 const list=Array.isArray(pref)?pref.filter(item=>item&&typeof item.title==='string'&&Array.isArray(item.ids)).slice(0,20):[];
 if(!home||!all.length)area.append(line('p',!home?'Verbind eerst Home Assistant.':'Nog geen actuele gegevens. Controleer je verbinding of wacht op een meting.','tMsg'));
 const connect=btn(home?'Koppeling controleren':'Home Assistant koppelen',portalLink);area.append(connect);
 if(!home)return;
 const fields=panelTypes[k], wrap=document.createElement('div');area.append(wrap);
 function store(){save(key,list);srcPanel(k)}
 function edit(idx){
  if(scope()!==home)return srcPanel(k);
  const old=list[idx], sources=signals();
  wrap.replaceChildren();
  const form=document.createElement('form');form.className='tForm';
  const label=line('label','Naam'), name=document.createElement('input');name.required=true;name.maxLength=42;name.value=old?.title||lookup(k)[1];label.append(name);form.append(label);
  const selects=fields.map((field,i)=>{
   const l=line('label',field),sel=document.createElement('select'),cam=field==='Camera';
   sel.add(new Option('Niet gekozen',''));
   for(const v of sources.filter(v=>cam?v.kind==='camera'&&window.huisToolSelected?.(v.id):['sensor','binary_sensor','climate'].includes(v.kind)).sort((a,b)=>a.name.localeCompare(b.name,'nl'))){
    sel.add(new Option(v.name+' · '+v.id,v.id))
   }
   if(old?.ids[i]&&![...sel.options].some(o=>o.value===old.ids[i]))sel.add(new Option('Tijdelijk niet beschikbaar',old.ids[i]));
   sel.value=old?.ids[i]||'';l.append(sel);form.append(l);
   if(cam&&sel.options.length===1)l.append(line('small','Voeg de camera eerst toe via Camera’s.'));
   return sel
  });
  const a=btn('Bewaren',null);a.type='submit';a.className='tPrimary';form.append(a,btn('Annuleren',()=>srcPanel(k)));
  form.onsubmit=e=>{e.preventDefault();if(scope()!==home)return srcPanel(k);
   const item={title:name.value.trim(),ids:selects.map(s=>s.value)};
   if(!item.title||!item.ids.some(Boolean))return report('Vul de naam in en kies minstens één bron.');
   if(old)list[idx]=item;else list.push(item);store()
  };wrap.append(form);name.focus()
 }
 list.forEach((v,idx)=>{
  const card=line('div','','tUnit');card.append(line('h3',v.title));
  for(const [i,id] of v.ids.entries()){
   if(!id||!fields[i])continue;
   if(fields[i]==='Camera'){
    card.append(btn('Camera bekijken',async()=>{
     if(scope()!==home)return srcPanel(k);
     try{box.close();await window.huisToolCamera(id,home)}catch{srcPanel(k);report('De gekozen camera is niet beschikbaar.')}
    }));continue
   }
   const row=line('div','','tReading'), n=line('span',fields[i]),value=line('b','—');
   value.dataset.src=id;value.dataset.scope=home;row.append(n,value);card.append(row)
  }
  card.append(btn('Aanpassen',()=>edit(idx)),btn('Verwijderen',()=>{if(scope()===home&&confirm('Deze weergave verwijderen? De bron in Home Assistant blijft bestaan.')){list.splice(idx,1);store()}}));wrap.append(card)
 });
 if(list.length<20&&all.length){wrap.append(btn('+ Opstelling toevoegen',()=>edit(-1)));if(!list.length)edit(-1)}
 sync()
}
function sync(){
 if(!box.open||!Object.prototype.hasOwnProperty.call(panelTypes,page))return;
 const all=new Map(signals().map(x=>[x.id,x]));
 for(const el of area.querySelectorAll('[data-src]')){
  const s=el.dataset.scope===scope()?all.get(el.dataset.src):null;
  txt(el,metric(s?.state,s?.unit));if(page==='custom'&&s)txt(el.previousElementSibling,s.name)
 }
}
window.addEventListener('huis-sources',sync);

let prices=null;
window.addEventListener('huis-dagkosten',e=>{prices=e.detail; if(box.open&&page==='budget')costs()});
function costs(){
 const node=$('today31');if(!node)return;
 const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),budget=read('goal',null),fmt=n=>n.toLocaleString('nl-BE',{style:'currency',currency:'EUR'}),goal=budget/days;
 const amount=prices&&Date.now()-prices.time<=21000&&new Date(prices.time).toDateString()===now.toDateString()?prices.amount:null;
 txt(node,(budget?'Richtbedrag per dag '+fmt(goal)+' · '+days+' dagen.\n':'')+(Number.isFinite(amount)?'Gemeten kosten vandaag '+fmt(amount)+(budget&&amount>goal?' · Boven je dagbedrag':''):'Nog geen actuele kosten. Controleer je meter en tarieven.'));
}
function budget(){
 const mac=$('ewTitle');
 if(mac){box.close();const fold=$('energyWatch')?.querySelector('details');if(fold)fold.open=true;mac.scrollIntoView({block:'center'});return}
 detail('budget');
 const l=line('label','Maandbudget in euro'),input=document.createElement('input');input.type='text';input.inputMode='decimal';input.maxLength=10;input.placeholder='Geen budget';input.value=String(read('goal','')).replace('.',',');l.append(input);
 const f=line('form','','tForm');const b=btn('Opslaan');b.type='submit';f.append(l,b);
 f.onsubmit=e=>{e.preventDefault();const n=input.value.trim().replace(',','.');
 if(n&&(!/^\d{1,6}(\.\d\d?)?$/.test(n)||Number(n)<=0))return report('Vul een geldig bedrag in of laat het veld leeg.');
 save('goal',n?Number(n):null);costs();report(n?'Je budget is bewaard.':'Budget verwijderd.')};
 const cost=line('p','','tMsg');cost.id='today31';
 area.append(line('p','Verdeel je maandbudget over de dagen van deze maand. De vergelijking gebruikt alleen het verbruik dat vandaag is gemeten en waarvoor je tarieven hebt ingevuld.'),f,cost,btn('Tarieven',()=>open('tariffs')));costs()
}
function check(){
 detail('check');const sensors=signals();
 for(const [a,b] of [['Home Assistant',scope()?(sensors.length?sensors.length+' bronnen':'Wachten op gegevens'):'Niet verbonden'],['Camera’s',sensors.filter(x=>x.kind==='camera').length+' in Home Assistant'],['Meter',apple?$('power')?.textContent||'—':$('rateTotal')?.textContent&&$('rateTotal').textContent!=='—'?'Dagkosten beschikbaar':'Controleer je meter en tarieven'],['Mijn tools',pins.length+' vastgezet']]){
  const n=line('div','','tReading');n.append(line('span',a),line('b',b));area.append(n)
 }
 area.append(btn('Koppelingen',portalLink),btn('Opnieuw controleren',check))
}
function open(k){
 if(!lookup(k))return;
 if(Object.prototype.hasOwnProperty.call(panelTypes,k))return srcPanel(k);
 if(k==='check')return check();
 if(k==='budget'&&!apple)return budget();
 if(apple&&k==='updates'){
  detail(k);area.append(line('p','Webapp 3.1 · Bij het openen controleert de webapp op nieuwe bestanden. Sluit de andere vensters van de app en laad opnieuw.'),btn('Opnieuw laden',async()=>{const r=await navigator.serviceWorker?.getRegistration();try{await r?.update()}catch{return report('Controleer je internetverbinding en probeer opnieuw.')}location.reload()}));return
 }
 const appleViews={p1:'energy',tariffs:'energy',budget:'energy',alert:'energy',lights:'devices',heat:'devices',agenda:'more',shop:'more',cam:'cameras',bell:'cameras'};
 if(apple&&appleViews[k]){
  box.close();document.querySelector('#tabs [data-go="'+appleViews[k]+'"]').click(); if(k==='shop')$('shopForm')?.scrollIntoView({block:'center'});if(k==='agenda')$('planForm')?.scrollIntoView({block:'center'});return
 }
 if(['radio','kijkradio','tv'].includes(k)&&window.portalMedia){box.close();return window.portalMedia.open(k)}
 if(['schedule','history','auto','waste','shop'].includes(k)&&window.portalRoutines){box.close();return window.portalRoutines.open(k==='auto'?'automation':k)}
 if(k==='connect')return portalLink();
 if(k==='cam'&&window.openCameras){box.close();return window.openCameras()}
 if(k==='lights'){
  detail(k);
  area.append(line('p','Kies waar je je lampen en stekkers beheert.'),btn('Eigen apparaten',()=>{box.close();document.querySelector('[data-panel="devices"]').click()}),btn('Home Assistant',portalLink));return
 }
 const sel={cam:'#haOpen',bell:'#haOpen',heat:'#haOpen',google:'#haOpen',voice:'[data-panel="voice"]',agenda:'[data-panel="agenda"]',p1:'#setupHome',alert:'#wonSignal',tariffs:'#ratesOpen',updates:'#releaseOpen',help:'[data-portal-support]'}[k];
 const control=sel&&document.querySelector(sel);
 if(control&&!control.disabled){box.close();control.click();return}
 detail(k);area.append(line('p','Deze functie is nog niet beschikbaar. Controleer je instellingen en probeer het opnieuw.'))
}
window.portalToolsCommand=t=>{
 const clean=t.toLocaleLowerCase('nl').replace(/^(?:toon|open|bekijk) /,'').replace(/^(?:mijn|de|het) /,'');
 const k=({tools:'list',boodschappenlijst:'shop',boodschappenlijstje:'shop',printer:'printer','3d printer':'printer',server:'server',batterij:'battery',budget:'budget'})[clean]||data.find(row=>['shop','radio','kijkradio','solar','printer','server','waste','history','schedule','tv','budget','battery','check','custom','auto'].includes(row[0])&&row[1].toLocaleLowerCase('nl')===clean)?.[0];
 if(k!=='list'&&!lookup(k))return false;
 $('homeDialog')?.close();if(k==='list')library();else open(k);return true
};
paint()
})();
