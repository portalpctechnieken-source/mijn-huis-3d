// Public tools. Preferences belong only to this browser or WebView.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const apple=!!$('tabs')&&!!$('houseTitle'), start=apple?document.querySelector('#home .headline'):$('woningStart');
if(!start||$('port31'))return;
const prefix=apple?'mh.ios.home.v1.tools31.':'portalpc.tools31.';
let frame=null;
function read(key,def){try{return JSON.parse(localStorage.getItem(prefix+key))??def}catch{return def}}
function save(key,d){try{localStorage.setItem(prefix+key,JSON.stringify(d));return true}catch{return false}}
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
 ['editor55','Woningeditor','Verdiepingen, kamers, foto’s, lichtpunten en stopcontacten in 3D','cube',0],
 ['hub50','Eigen domoticaserver','Apparaten, scènes en tijdschema’s','server',0],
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
 ['privacy48','Privacy en voorwaarden','Mijn keuzes en vrijwillig verbeteren','list',4],
 ['help','Fout melden','Controleer het voorbeeld voor verzending','list',4]
].filter(([k])=>!apple||!['google','voice'].includes(k));
const lookup=k=>data.find(x=>x[0]===k);
let pins=read('pins',[]);pins=Array.isArray(pins)?[...new Set(pins.filter(k=>lookup(k)))]:[];
const box=document.createElement('dialog');box.id='tool31';box.setAttribute('aria-labelledby','toolTitle31');
box.innerHTML='<header><div><small>MIJN HUIS 3D &nbsp; / &nbsp; 5.6.12</small><h2 id="toolTitle31">Mijn tools</h2></div><button id="toolClose31" aria-label="Sluiten">'+ico('close')+'</button></header><div id="toolBody31"></div><div class="tFoot"><span id="toolNote31" role="status"></span><button id="toolDone31">Gereed</button></div>';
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
const report=msg=>txt($('toolNote31'),msg);
const btn=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b};
function paint(){
 bar.replaceChildren();
 const edit=btn('',library);edit.id='myTools31';edit.dataset.toolCount=String(data.length);edit.innerHTML=ico('menu')+(apple?'<span>Mijn tools</span>':'<span><b>Mijn tools</b><small>'+(pins.length?pins.length+' vastgezet':'Kies je favorieten')+'</small></span>')+ico('add');edit.setAttribute('aria-haspopup','dialog');bar.append(edit);
 if(!pins.includes('hub50')){
  const hub=btn('',()=>open('hub50'));hub.id='hubStart50';hub.setAttribute('aria-label','Eigen domoticaserver');hub.innerHTML=ico('server')+'<span>Domoticaserver</span>';bar.append(hub)
 }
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
 const next75=on?pins.filter(x=>x!==k):pins.concat(k);
 if(!save('pins',next75))return report('Snelkoppeling niet bewaard. Controleer de vrije ruimte en lokale opslag.');
 pins=next75;paint();drawCards();report(row[1]+(on?' verwijderd van je beginscherm.':' toegevoegd aan je beginscherm.'));
 $('toolCards31')?.querySelector('[data-pin="'+k+'"]')?.focus({preventScroll:true})
}
function drawCards(){
 const cards=$('toolCards31');cards.replaceChildren();
 const term=query.toLocaleLowerCase('nl');
 const shown=data.filter(([k,n,desc,img,g])=>(group===-1||group===g||group===-2&&pins.includes(k))&&
   (n+' '+desc).toLocaleLowerCase('nl').includes(term));
 txt($('toolCount541'),shown.length+(shown.length===1?' tool':' tools'));
 $('toolReset541').hidden=group===-1&&!query;
 area.querySelector('.tExtras541').hidden=group!==-1||!!query;
 const sorted=group===-1?shown.sort((a,b)=>a[4]-b[4]):shown;
 let previous=-1;
 for(const [k,n,desc,img,g] of sorted){
  if(group===-1&&previous!==g){
   const heading=document.createElement('h3');heading.className='tGroup541';heading.textContent=groups[g];
   cards.append(heading);previous=g
  }
  const pinned=pins.includes(k);
  const row=document.createElement('div');row.className='tCard';row.dataset.color=g;
  const b=btn('',()=>open(k));b.className='tOpen';b.innerHTML='<span class="tIcon">'+ico(img)+'</span><span><b>'+n+'</b><small>'+desc+'</small></span>';
  const add=btn('',()=>change(k));add.className='tPin';add.dataset.pin=k;add.setAttribute('aria-pressed',String(pinned));
  add.title=n+(pinned?' verwijderen van beginscherm':' toevoegen aan beginscherm');add.setAttribute('aria-label',add.title);add.innerHTML=ico(pinned?'tick':'add');
  row.append(b,add);cards.append(row)
 }
 if(!shown.length){
  const empty=document.createElement('p');empty.className='tEmpty541';
  empty.textContent=group===-2&&!pins.length?'Hier komen je favorieten. Tik bij Alle tools op + naast een tool.':'Geen tools gevonden. Kies een andere categorie of pas je zoekterm aan.';
  cards.append(empty)
 }
}
// Optional on-device ranking. Only tool identifiers drawn from the catalog are kept.
const choiceKey48=prefix+'local-ranking-v1';
const isTool48=k=>typeof k==='string' && !['privacy48','help','updates'].includes(k) && !!lookup(k);
const help48={"P1-01": "Open je meterapp. Controleer of de metingen daar binnenkomen en of de lokale API aanstaat.", "NET-01": "Kijk of je eigen server bereikbaar is en controleer de wifi. Probeer daarna opnieuw.", "HA-01": "Controleer of je installatie bereikbaar is in Home Assistant en of je koppeling nog geldig is.", "APP-01": "Sluit de app volledig en open opnieuw. Controleer of er een update is.", "APP-02": "Vernieuw de gegevens en controleer de stand op het toestel voordat je opnieuw bedient.", "CAM-01": "Test het beeld in de camera-app. Controleer daarna of de videobron nog beschikbaar is.", "CAM-02": "Wacht op een nieuwe foto. Controleer bij een batterijcamera of de camera wakker is.", "BEL-01": "Controleer meldingen en mediavolume. Test daarna de bel met de app geopend.", "UPD-01": "Controleer internet en probeer de updatecontrole later opnieuw.", "SET-01": "Controleer de gemarkeerde instellingen en lees de gegevens opnieuw in.", "DATA-01": "Controleer of er vrije ruimte is en of de app lokaal mag opslaan.", "WEER-01": "Controleer de internetverbinding en wacht tot de weergegevens vernieuwen."};
const community48=[];
const texts48={
 "Privacy": [
  [
   "Wie beheert de gegevens?",
   "Portal Pc (PortalPC Technieken), België · btw BE 0742.839.559 · info@portalpc.be. Bedrijfsgegevens en vestiging vind je in KBO Public Search via ondernemingsnummer 0742839559. Editie 4.1 · 22 december 2026."
  ],
  [
   "Jouw woning",
   "Instellingen, koppelingen en metingen staan op je toestel, je eigen server of bij de diensten die je kiest. Wie toegang heeft tot hetzelfde gebruikersprofiel kan ook de lokale suggesties zien. Beveilig je toestellen. Je blijft zelf verantwoordelijk voor gepast gebruik van beelden en opnames."
  ],
  [
   "Persoonlijke suggesties",
   "Alleen als je dit aanzet, bewaart de app op dit toestel een afnemende score per tool die je via Mijn tools opent. Geen tijdstippen, inhoud of bedieningsopdrachten. De scores verdwijnen bij uitschakelen, wissen of verwijderen van de appgegevens. De app stuurt de scores nergens naartoe."
  ],
  [
   "Fout melden of helpen verbeteren",
   "De laatste acht foutcodes en hun tijdstip blijven in het geheugen tot je de pagina herlaadt, de log wist of de app afsluit. Via Fout melden kun je een voorbeeld met tijd, onderwerp, platform en versie sturen voor ondersteuning. Om te helpen verbeteren stuur je apart, per keer met je toestemming, alleen de getoonde codes met een vaste aanduiding. Er is geen automatische verzending."
  ],
  [
   "Wat PortalPC ontvangt",
   "Je maildienst en die van PortalPC verwerken e-mail. PortalPC ziet ook de afzender en eventuele handtekening. Een mail is dus niet anoniem. Controleer je concept en verwijder extra tekst. Deel geen beelden, adressen, sleutels of wachtwoorden. PortalPC behandelt een hulpvraag om je te antwoorden en gebruikt alleen apart aangeboden verbetercodes om hulp te rangschikken."
  ],
  [
   "Bewaren en intrekken",
   "PortalPC verwijdert verbetermails na verwerking en supportmails na afhandeling, behoudens wettelijke bewaarplichten. De verbeterlijst bevat enkel totalen per vaste code zonder koppeling aan afzenders. Deze totalen blijven bruikbaar voor volgende versies. Je kunt toestemming op elk moment intrekken via info@portalpc.be. Dit verandert eerdere rechtmatige verwerking niet. Uit samengevoegde totalen kan PortalPC jouw bijdrage niet afzonderen."
  ],
  [
   "Je rechten",
   "Vraag via info@portalpc.be om inzage, correctie, verwijdering, beperking, bezwaar of overdracht waar van toepassing. Je kunt een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit via gegevensbeschermingsautoriteit.be. Je kunt alle gewone functies blijven gebruiken zonder aan verbetering mee te doen."
  ],
  [
   "Externe diensten",
   "De webapp en updatecontrole maken verbinding met GitHub. Je gekozen radio, weer, spraak, clouddiensten en apparaatkoppelingen kunnen eigen gegevens verwerken, zoals je netwerkadres. Raadpleeg de uitleg van de betreffende dienst voor ontvangers, eventuele doorgifte buiten de EER en bewaartermijnen. Plaats geen privégegevens in openbare GitHub-meldingen."
  ]
 ],
 "Algemene voorwaarden": [
  [
   "Aanbieder en gebruik",
   "Portal Pc (PortalPC Technieken) · btw BE 0742.839.559 · België · info@portalpc.be. Editie 4.1 van 22 december 2026. Je mag Mijn Huis 3D voor eigen gebruik installeren en gebruiken op toestellen en installaties waarvoor je toestemming hebt. Delen van foutcodes en persoonlijke suggesties zijn vrijwillig."
  ],
  [
   "Veilig bedienen",
   "Test elke koppeling en elk schema eerst onder toezicht. Controleer de werkelijke stand op het toestel. Verouderde metingen, onderbroken verbindingen en wijzigingen bij leveranciers kunnen de werking beïnvloeden. Zorg dat je installatie ook handmatig en veilig te bedienen blijft."
  ],
  [
   "Camera’s en veiligheid",
   "Respecteer privacy, informeer betrokkenen waar nodig en beperk opnames en toegang. Gebruik de app alleen als extra hulpmiddel naast de vereiste rookmelders, beveiliging en veiligheidsvoorzieningen. Beeldanalyse en meldingen kunnen iets missen of een vals alarm geven."
  ],
  [
   "Updates en rechten",
   "Bewaar een eigen back-up voor een update. Download officiële versies bij PortalPC op GitHub. De makers behouden hun rechten. Licenties van meegeleverde onderdelen en wettelijke rechten blijven gelden. Je mag een aangepaste uitgave niet als een officiële versie van PortalPC presenteren."
  ],
  [
   "Problemen en aansprakelijkheid",
   "Meld fouten via info@portalpc.be en geef alleen noodzakelijke informatie. Voor zover wettelijk toegestaan is PortalPC niet verantwoordelijk voor schade die uitsluitend voortkomt uit onbevoegd gebruik, externe storingen of een foutieve installatie door de gebruiker. Dwingende aansprakelijkheid, garanties en consumentenrechten blijven onverkort gelden."
  ],
  [
   "Wijzigingen",
   "Bij een nieuwe versie beschrijft PortalPC belangrijke wijzigingen in de handleiding. Een nieuw gebruik van vrijwillig gedeelde gegevens vereist een aparte keuze. Deze tekst verleent op zichzelf geen toestemming om gegevens te delen."
  ]
 ]
}
;
function scores48(){
 try{
  const saved=JSON.parse(localStorage.getItem(choiceKey48));
  if(!saved||saved.optIn!==true||!Array.isArray(saved.weights))return null;
  return new Map(saved.weights.filter(v=>Array.isArray(v)&&isTool48(v[0])&&Number.isFinite(v[1])&&v[1]>0&&v[1]<=30))
 }catch{return null}
}
function save48(scores){
 try{
  if(scores===null)localStorage.removeItem(choiceKey48);
  else localStorage.setItem(choiceKey48,JSON.stringify({optIn:true,weights:Array.from(scores)}));
  return true
 }catch{return false}
}
function observe48(k){
 if(!isTool48(k))return;
 const m=scores48();if(!m)return;
 for(const [id,n] of m){if(n<.08)m.delete(id);else m.set(id,Math.round(n*940)/1000)}
 m.set(k,(m.get(k)||0)+1);save48(m)
}
function top48(m){
 return Array.from(m||[]).filter(pair=>pair[1]>=1.4).sort((a,b)=>b[1]-a[1]).slice(0,3).map(pair=>pair[0])
}
function strip48(){
 const previous=area.querySelector('.ppStrip');if(previous)previous.remove();
 const strip=document.createElement('div');strip.className='ppStrip';
 const edit=btn('Privacy en voorwaarden',settings48);edit.className='ppGo';strip.append(edit);
 const ranked=top48(scores48());
 if(ranked.length){
  const n=document.createElement('strong');n.textContent='Vaak gebruikt';strip.append(n);
  for(const k of ranked)strip.append(btn(lookup(k)[1],()=>open(k)))
 }
 area.querySelector('.tTags').after(strip)
}
function settings48(){
 page='privacy48';area.replaceChildren();report('');
 txt($('toolTitle31'),'Privacy en voorwaarden');txt($('toolDone31'),'Mijn tools');
 const node=(el,tag,s='',cl='')=>{const x=document.createElement(tag);x.textContent=s;x.className=cl;el.append(x);return x};
 const panel=node(area,'section','','ppPanel'),nav=node(panel,'nav','','ppNav'),content=node(panel,'div','','ppContents');
 nav.setAttribute('aria-label','Informatie en keuzes');
 const block=title=>{const el=node(content,'article');node(el,'h3',title);return el};
 const button=(el,s,fn)=>{const b=btn(s,fn);el.append(b);return b};
 function check(el,text){
  const label=node(el,'label'),cb=node(label,'input');cb.type='checkbox';node(label,'span',text);return cb
 }
 function show(title){
  for(const b of nav.children)b.setAttribute('aria-pressed',String(b.textContent===title));
  content.replaceChildren();area.scrollTop=0;
  if(title!=='Mijn keuzes'){
   for(const [head,s] of texts48[title])node(block(head),'p',s);
   return
  }
  const main=block('Mijn snelkoppelingen');
  node(main,'p','Zet je meest gebruikte tools bovenaan in Mijn tools. Alleen dit toestel onthoudt welke tools je hier opent. De app verandert geen instellingen of apparaten.');
  const on=check(main,'Leer op dit toestel'),note=node(main,'p','','ppNote');
  note.setAttribute('role','status');
  const clear=button(main,'Voorkeuren wissen',()=>update(true));
  function status(){
   const scores=scores48();on.checked=scores!==null;clear.disabled=!scores?.size;
   const best=top48(scores).map(k=>lookup(k)[1]);
   note.textContent=!on.checked?'Uit · Geen scores opgeslagen.':best.length?'Vaak gebruikt · '+best.join(' · '):'Aan · Open een tool een paar keer om hem hier te zien.'
  }
  function update(reset){
   const ok=save48(on.checked?new Map():null);
   status();if(!ok)note.textContent='Opslag geblokkeerd. Controleer de instellingen van dit toestel.';
   else if(reset)note.textContent='Scores gewist. De app kan opnieuw leren.';
  }
  on.onchange=()=>update(false);status();
  const codes=()=>Array.from(new Set(window.PortalLog?.codes48?.()||[])).filter(c=>Object.prototype.hasOwnProperty.call(help48,c)).slice(0,8).sort();
  const list=codes();
  if(list.length){
   const hints=block('Hulp bij deze melding');
   for(const code of list)node(hints,'p',code+' · '+help48[code]);
  }
  const share=block('Help Mijn Huis 3D verbeteren');
  node(share,'p','Geen automatische verzending. Na jouw keuze telt PortalPC foutcodes samen om hulp in volgende versies beter te rangschikken. Je gebruiksscores blijven op dit toestel.');
  if(!list.length)node(share,'p','Geen foutcodes om te delen.','ppNote');
  else{
   const body='MH3D-VERBETEREN-1 '+list.join(' ');
   node(share,'p','De volledige inhoud van je bijdrage');
   node(share,'pre',body);
   node(share,'p','Je mailapp voegt je afzender en mogelijk een handtekening toe. Controleer dit voor je verzendt. PortalPC verwijdert je mail na verwerking. Intrekken kan via info@portalpc.be. Lees ook Privacy.');
   const yes=check(share,'PortalPC mag deze codes één keer meetellen voor verbetering.');
   const msg=node(share,'p','','ppNote');msg.setAttribute('role','status');
   const send=button(share,'E-mail opstellen',async e=>{
    if(!e.isTrusted||!yes.checked||send.disabled)return;
    const valid=list.every(c=>codes().includes(c));
    yes.checked=false;send.disabled=true;
    if(!valid){msg.textContent='De log is gewijzigd. Open Mijn keuzes opnieuw.';return}
    msg.textContent='Verstuur zelf vanuit je mailapp. Geen mailapp? Kopieer de regel hierboven naar info@portalpc.be.';
    try{
     if(document.querySelector('script[data-product="Android"]')){
      const r=await window.Woning.request('/api/support/email',{method:'POST',body:JSON.stringify({body})});
      if(!r.ok||!(await r.json()).ok)throw Error()
     }else{
      const a=document.createElement('a');a.href='mailto:info@portalpc.be?subject=Mijn%20Huis%203D%20verbeteren&body='+encodeURIComponent(body);a.click()
     }
    }catch{msg.textContent='Geen mailapp geopend. Kopieer de getoonde regel naar info@portalpc.be.'}
   });
   send.disabled=true;yes.onchange=()=>send.disabled=!yes.checked;
   button(share,'Foutcodes wissen',()=>{window.PortalLog?.reset();show(title);nav.firstChild.focus()})
  }
  if(community48.length){
   const common=block('Veel gemelde problemen');
   node(common,'p','Samengevoegde meldingen uit vorige versies. Dit zijn geen meldingen van je eigen woning.');
   for(const id of community48)node(common,'p',help48[id])
  }
  node(content,'p','Gebouwd door PortalPC · info@portalpc.be · BE 0742.839.559','ppBy')
 }
 for(const name of ['Mijn keuzes','Privacy','Algemene voorwaarden'])button(nav,name,()=>show(name));
 show('Mijn keuzes');if(!box.open)box.showModal();nav.firstChild.focus({preventScroll:true});area.scrollTop=0
}

function library(){
 page='list';txt($('toolTitle31'),'Mijn tools · '+data.length);txt($('toolDone31'),'Sluiten');report('Met + zet je een favoriet op je beginscherm.');
 area.innerHTML='<label class="tSearch"><input type="search" placeholder="Zoek een tool" aria-label="Zoek een tool" aria-controls="toolCards31" autocomplete="off"></label><div class="tTags" role="group" aria-label="Toon tools per categorie"></div><div class="tResult541"><strong id="toolCount541" role="status" aria-atomic="true"></strong><button type="button" id="toolReset541" hidden>Alles tonen</button></div><div id="toolCards31"></div>';
 const search=area.querySelector('input'),filters=area.querySelector('.tTags');
 search.value=query;search.oninput=()=>{query=search.value.trim();drawCards()};
 function selectGroup(index){
  group=index;
  Array.from(filters.children).forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index+2)));
  drawCards()
 }
 ['Mijn keuze','Alle tools',...groups].forEach((n,i)=>{
  const b=btn(n,()=>selectGroup(i-2));b.setAttribute('aria-pressed',String(group===i-2));b.setAttribute('aria-controls','toolCards31');filters.append(b)
 });
 $('toolReset541').onclick=()=>{query=search.value='';selectGroup(-1);filters.children[1].focus({preventScroll:true});area.scrollTop=0};
 window.renderConnections32(area);strip48();
 const links=area.querySelector('.c32launch'),extras=document.createElement('div');
 extras.className='tExtras541';
 area.querySelector('.tResult541').before(extras);
 extras.append(area.querySelector('.ppStrip'));
 if(links){
  const heading=document.createElement('h3');heading.className='tGroup541';heading.textContent='Apparaten en verbindingen';
  extras.append(heading,links)
 }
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
 function store(){if(!save(key,list)){srcPanel(k);report('Opstelling niet bewaard. Controleer de vrije ruimte en lokale opslag.');return}srcPanel(k)}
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
 if(!save('goal',n?Number(n):null))return report('Budget niet bewaard. Controleer de vrije ruimte en lokale opslag.');costs();report(n?'Je budget is bewaard.':'Budget verwijderd.')};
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
function extraHour75(){
 detail('heat');
 const main=btn('Thermostaat bedienen',()=>open('heat',true));main.className='tPrimary';
 const card=line('section','','hour75');
 area.append(main,card);
 card.append(line('h3','Een extra uur verwarmen'),
   line('p','Maak een regel voor je eigen Home Assistant. Als je buiten je weekschema van Uit naar Verwarmen gaat, stopt de verwarming een uur later. Een gepland blok neemt het over. De regel start zelf geen verwarming.'),
   line('p','Ook een start via een andere app telt mee. Gebruik dit alleen met een thermostaat die Uit en Verwarmen ondersteunt, zonder een tweede programma of conflicterende vorstregeling.'),
   line('p','Maak bij Instellingen → Apparaten & diensten → Helpers een schema met je toegestane uren en een aparte timer van één uur. Zet herstellen na herstart aan. Gebruik de volledige entiteits-ID’s van je eigen woning.'));
 const form=line('form','','tForm');
 const message=line('p','','tMsg');message.setAttribute('role','status');
 const output=line('div','');output.hidden=true;
 const code=document.createElement('textarea');code.readOnly=true;code.rows=8;code.spellcheck=false;code.setAttribute('aria-label','Automatisering voor Home Assistant');
 const fields=[['Thermostaat','climate','woonkamer'],['Verwarmingsuren','schedule','verwarming'],['Extra timer','timer','extra_uur']].map(([label,domain,example])=>{
  const l=line('label',label),f=document.createElement('input');f.autocomplete='off';f.spellcheck=false;f.autocapitalize='none';f.placeholder=domain+'.'+example;f.maxLength=180;f.required=true;
  f.oninput=()=>{output.hidden=true;code.value='';message.textContent=''};
  l.append(f);form.append(l);return [f,domain]
 });
 const go=btn('Regel maken');go.type='submit';form.append(go);
 const copy=btn('Regel kopiëren',async()=>{
  const value=code.value;if(!value)return;
  try{await navigator.clipboard.writeText(value);if(code.value===value)message.textContent='Gekopieerd. Plak de regel in Home Assistant.'}
  catch{if(code.value===value){code.focus();code.select();message.textContent='Kopieer de geselecteerde tekst zelf.'}}
 });
 output.append(line('p','Ga naar Instellingen → Automatiseringen & scènes. Maak een lege automatisering, kies in het menu Bewerken in YAML en vervang de inhoud door de regel hieronder. Controleer alle drie de namen vóór je opslaat. Deze regel kan je verwarming uitschakelen.'),code,copy);
 form.onsubmit=e=>{
  e.preventDefault();const ids=[];
  for(const [f,d] of fields){
   const v=f.value.trim();
   if(!v.startsWith(d+'.')||!/^[a-z]+\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(v)){
    message.textContent='Vul een geldige naam in zoals '+f.placeholder+'.';f.focus();return
   }
   ids.push(v)
  }
  code.value="alias: Mijn Huis 3D · Extra verwarmingsuur\ndescription: Buiten de verwarmingsblokken geeft een overgang van uit naar verwarmen één extra uur. Een nieuw blok neemt het over. De timer geeft zelf geen startopdracht aan de thermostaat.\ntriggers:\n- trigger: state\n  entity_id: climate.kies_thermostaat\n  to: heat\n  id: start\n  from: 'off'\n- trigger: state\n  entity_id: climate.kies_thermostaat\n  to: 'off'\n  id: uit\n- trigger: state\n  entity_id: schedule.kies_schema\n  to: 'on'\n  id: blok\n- trigger: state\n  entity_id: schedule.kies_schema\n  to: 'off'\n  id: einde\n- trigger: state\n  entity_id: timer.kies_timer\n  to: idle\n  id: verstreken\n- trigger: state\n  entity_id: timer.kies_timer\n  to: paused\n  id: pauze\n- trigger: homeassistant\n  event: start\n  id: herstel\n- trigger: time_pattern\n  seconds: '30'\n  id: controle\nconditions: []\nactions:\n- choose:\n  - alias: Een extra uur starten\n    conditions:\n    - condition: trigger\n      id: start\n    - condition: state\n      entity_id: schedule.kies_schema\n      state: 'off'\n    - condition: state\n      entity_id: climate.kies_thermostaat\n      state: heat\n    - condition: state\n      entity_id: timer.kies_timer\n      state:\n      - idle\n      - active\n      - paused\n    sequence:\n    - action: timer.start\n      target:\n        entity_id: timer.kies_timer\n      data:\n        duration: 01:00:00\n  - alias: Stop de timer bij uitzetten of een gepland blok\n    conditions:\n    - condition: state\n      entity_id: timer.kies_timer\n      state:\n      - active\n      - paused\n    - condition: or\n      conditions:\n      - condition: state\n        entity_id: schedule.kies_schema\n        state: 'on'\n      - condition: state\n        entity_id: climate.kies_thermostaat\n        state: 'off'\n    sequence:\n    - action: timer.cancel\n      target:\n        entity_id: timer.kies_timer\n  - alias: Buiten het schema uitschakelen als het uur voorbij is\n    conditions:\n    - condition: state\n      entity_id: schedule.kies_schema\n      state: 'off'\n    - condition: state\n      entity_id: climate.kies_thermostaat\n      state: heat\n    - condition: not\n      conditions:\n      - condition: state\n        entity_id: timer.kies_timer\n        state: active\n    sequence:\n    - condition: state\n      entity_id: schedule.kies_schema\n      state: 'off'\n    - condition: state\n      entity_id: climate.kies_thermostaat\n      state: heat\n    - condition: template\n      value_template: '{{ ''off'' in (state_attr(''climate.kies_thermostaat'', ''hvac_modes'') or []) and not is_state(''timer.kies_timer'', ''active'') }}'\n    - action: climate.set_hvac_mode\n      target:\n        entity_id: climate.kies_thermostaat\n      data:\n        hvac_mode: 'off'\nmode: queued\nmax: 8\n".replaceAll('climate.kies_thermostaat',ids[0]).replaceAll('schedule.kies_schema',ids[1]).replaceAll('timer.kies_timer',ids[2]);
  output.hidden=false;message.textContent='Voorbeeld gereed. Controleer de namen in Home Assistant. Er is nog niets geactiveerd.';output.scrollIntoView({block:'nearest'})
 };
 card.append(form,message,output)
}

/* begin hub50 */
function hub50(){
 detail('hub50');
 const android=!!document.querySelector('script[data-product="Android"]')||location.origin==='https://appassets.androidplatform.net';
 const desktop=!apple&&!android, el=line, root=el('section','','hub50');
 const heading=el('div','','hubIntro'), tag=el('span','','hubTag'), title=el('h3','Eigen domoticaserver');
 const hint=el('p',''), icon=el('span','','hubSymbol');icon.innerHTML=ico('server');
 const branding=el('div','');branding.append(tag,title,hint);heading.append(icon,branding);
 const nav=el('div','','hubNav'), content=el('div','','hubContent');
 nav.setAttribute('role','group');nav.setAttribute('aria-label','Onderdelen domoticaserver');
 root.append(heading,nav,content);area.append(root);
 const button=(label,fn,style='')=>{const b=btn(label,fn);b.className=style;return b};
 const row=(...nodes)=>{const r=el('div','','hubRow');r.append(...nodes);return r};
 const card=(...nodes)=>{const c=el('div','','hubCard');c.append(...nodes);return c};
 const label=(title,field)=>{const l=el('label',title);l.append(field);return l};
 const tip=text=>el('p',text,'hubHint');
 const headline=(text,description)=>{title.textContent=text;hint.textContent=description};
 if(apple){
   tag.textContent='Op je thuisnetwerk';
   headline('Start op je pc of Mac','Maak van je eigen computer een domoticaserver. Laat die aan voor automatische schakelmomenten.');
   for(const [k,v] of [
    ['1 · Open Mijn Huis 3D 5.6.12','Kies op Windows of macOS de knop Domoticaserver.'],
    ['2 · Koppel je apparaten','Voeg een lamp of een schakelaar toe. Bij Lokale domotica kun je uitgangen van je installatie inlezen.'],
    ['3 · Kies je schakelmomenten','Maak een regel, kies de dagen en het uur, bewaar de regel en activeer hem op de computer.'],
    ['4 · Bedien via Android','Deel apparaten op de computer, activeer de verbinding bij Android en maak een tijdelijke code. Open de domoticaserver in de Android-app om te koppelen.']
   ])content.append(card(el('strong',k),tip(v)));
   report('Op iPhone en iPad vind je hier de uitleg. De server bedienen via de webapp is nog niet beschikbaar.');
   return
 }
 let busy=false,tab='devices',model=null,lan=null;
 const here=()=>box.open&&root.isConnected;
 function tell(msg){if(here())report(msg)}
 async function request(payload){
   const opts={method:'POST',cache:'no-store',headers:{'X-Huis-Request':'1','Content-Type':'application/json'},body:JSON.stringify(payload)};
   let res,data;
   try{
     res=android?await window.Woning.request('/api/lan50',opts):await fetch('/api/hub',{...opts,mode:'same-origin',redirect:'error'});
     data=await res.json();
   }catch{throw Error('Geen bevestiging ontvangen. Controleer de verbinding en lees de stand opnieuw.')}
   if(!res.ok||!data||data.error&&!(payload.op==='lan.info'&&'enabled' in data))
     throw Error(typeof data?.error==='string'?data.error:'De server heeft deze opdracht niet bevestigd.');
   return data
 }
 async function run(task,pending='Server raadplegen…'){
   if(busy||!here())return;
   const enabled=[...root.querySelectorAll('button,input,select')].filter(e=>!e.disabled);
   busy=true;root.setAttribute('aria-busy','true');for(const e of enabled)e.disabled=true;
   tell(pending);
   try{await task()}
   catch(e){tell(e.message||'Controleer de verbinding.')}
   finally{for(const e of enabled)if(e.isConnected)e.disabled=false;busy=false;root.removeAttribute('aria-busy')}
 }
 function confirmAction(question,caption,yes,fn){
   if(busy||!here())return;
   const old=[...content.childNodes],focus=document.activeElement,top=area.scrollTop;
   const back=button('Annuleren',()=>{content.replaceChildren(...old);area.scrollTop=top;focus?.focus({preventScroll:true});tell('')});
   const ok=button(yes,fn,'tPrimary');
   content.replaceChildren(card(el('h3',question),tip(caption),row(back,ok)));
   tell('');area.scrollTop=0;back.focus({preventScroll:true})
 }
 const deviceName=id=>model?.devices?.find(d=>d.id===id)?.name||'Ontbrekend apparaat';
 const deviceLabel=d=>[d.driver,d.kind==='light'?'Lamp':'Schakelaar'].filter(Boolean).join(' · ');
 const name=(main,sub)=>{const n=el('div','','hubName');n.append(el('strong',main),el('small',sub));return n};
 const actionText=r=>r.actions.map(a=>deviceName(a.id)+' '+(a.on?'aan':'uit')).join(' · ');
 const days=['Ma','Di','Wo','Do','Vr','Za','Zo'];
 const when=r=>!r.at?'Handmatige scène':(r.days.length===7?'Elke dag':r.days.map(d=>days[d-1]).join(' '))+' · '+r.at;
 const tabs=android?[['devices','Apparaten'],['lan','Koppeling']]:
    [['devices','Apparaten'],['rules','Regels'],['lan','Android'],['events','Logboek']];
 function select(key){
   tab=key;area.scrollTop=0;content.replaceChildren();nav.replaceChildren();tell('');
   for(const [id,title] of tabs){
     const item=button(title,()=>load(id));item.setAttribute('aria-pressed',String(tab===id));nav.append(item)
   }
 }
 function load(key=tab){
   run(async()=>{
     if(!model&&!lan){
       select(key);content.append(card(tip('De server wordt opgehaald.'),button('Opnieuw proberen',()=>load(key))));
       if(android)content.append(button('Koppeling bekijken',()=>load('lan')))
     }
     if(key==='lan'||android){
       lan=await request({op:'lan.info'});if(!here())return;
       if(key==='lan'||!lan.paired)return connection()
     }
     const data=await request({op:'status'});if(here())render(data,key)
   })
 }
 function render(data,key){
   if(!Array.isArray(data.devices))throw Error('De server gaf geen geldige apparatenlijst door.');
   model=data;select(key);
   tag.textContent=android?'Gekoppeld · '+lan.ip:'Lokale server';
   const count=model.devices.length;
   headline(count===1?'1 apparaat':count+' apparaten',android?'Je bedient de apparaten die deze computer met je deelt.':
      (model.rules||[]).filter(r=>r.enabled&&r.at).length+' actieve tijdschema’s · Laat deze computer aan voor de automatische bediening.');
   if(tab==='devices')devices();
   if(tab==='rules')rules();
   if(tab==='events')events()
 }
 function update(data,msg){
   run(async()=>{
    const result=await request(data);if(!here())return;
    render(result,tab);tell(msg||result.message||'Overzicht vernieuwd.')
   },'Opdracht verwerken…')
 }
 function devices(){
   const head=row(button('Vernieuwen',()=>load()));
   if(desktop){
     head.prepend(button('Apparaat toevoegen',()=>{box.close();document.querySelector('[data-panel="devices"]')?.click()},'tPrimary'),
       button('Lokale domotica',()=>{box.close();window.hubLocal50()}))
   }
   content.append(head);
   if(!model.devices.length){
     content.append(card(el('strong',android?'Er is nog niets gedeeld':'Koppel je eerste apparaat'),tip(android?
       'Open de domoticaserver op de computer en kies bij een apparaat Delen. Tik daarna hier op Vernieuwen.':
       'Voeg rechtstreeks een lamp of schakelaar toe. Gebruik Lokale domotica voor Qbus, Niko of IPBuilding. Open daar je installatie om de uitgangen in te lezen.')));
     return
   }
   for(const d of model.devices){
     const status=el('small','','hubState');status.setAttribute('role','status');
     const tile=card(),controls=row();
     const title=name(d.name,deviceLabel(d));
     const op=on=>run(async()=>{
       status.textContent='';status.removeAttribute('data-on');
       const s=await request(on===undefined?{op:'read',id:d.id}:{op:'switch',id:d.id,on});
       if(!here()||!tile.isConnected)return;
       const known=typeof s.on==='boolean';
       status.dataset.on=known?String(s.on):'unknown';
       status.textContent=(known?(s.on?'Aan':'Uit'):'Stand onbekend')+' · '+new Date().toLocaleTimeString('nl-BE');
       tell(s.message||(known?'Stand ontvangen.':'Controleer het apparaat.'))
     },on===undefined?'Stand opvragen…':'Schakelopdracht versturen…');
     const change=on=>confirmAction(d.name+' '+(on?'aan':'uit')+'zetten?',deviceLabel(d),on?'Zet aan':'Zet uit',()=>{
       devicesBack();op(on)
     });
     let prev,scroll;
     function switchTo(on){prev=[...content.childNodes];scroll=area.scrollTop;change(on)}
     function devicesBack(){content.replaceChildren(...prev);area.scrollTop=scroll;prev=null}
     controls.append(button('Stand',()=>op()),button('Aan',()=>switchTo(true),'hubOn'),button('Uit',()=>switchTo(false)));
     for(const b of controls.children)b.setAttribute('aria-label',b.textContent+' · '+d.name);
     if(desktop){
       const share=button(d.shared?'Delen stoppen':'Delen',()=>confirmAction(d.shared?'Delen stoppen?':'Met Android delen?',d.shared?
         d.name+' verdwijnt uit de lijst op alle gekoppelde Android-toestellen.':
         'Alle gekoppelde Android-toestellen kunnen '+d.name+' lezen en schakelen. Deel alleen apparaten die zij mogen bedienen.',
         d.shared?'Delen stoppen':'Toestaan',()=>update({op:'share',id:d.id,shared:!d.shared},d.shared?'Delen gestopt.':'Gedeeld met gekoppelde Android-toestellen.')));
       share.setAttribute('aria-label',share.textContent+' · '+d.name);controls.append(share);
       if(d.shared)title.lastElementChild.textContent+=' · Gedeeld'
     }
     title.append(status);tile.classList.add('hubSplit');tile.append(title,controls);content.append(tile)
   }
 }
 function rules(){
   content.append(row(button('+ Nieuwe regel',()=>edit(),'tPrimary'),button('Vernieuwen',()=>load())));
   if(!model.rules.length)content.append(card(el('strong','Stel je eerste regel samen'),tip('Schakel meerdere apparaten op een vast uur of bewaar een scène die je zelf start.')));
   for(const r of model.rules){
     const state=el('span',!r.at?'Scène':r.enabled?'Actief':'Inactief','hubBadge');state.dataset.on=String(r.enabled);
     const tile=card(row(name(r.name,when(r)),state),tip(actionText(r)));
     if(r.last||r.result)tile.append(el('small',[r.last,r.result].filter(Boolean).join(' · ')));
     const actions=row(button('Wijzigen',()=>edit(r)));
     if(r.at)actions.append(button(r.enabled?'Pauzeren':'Activeren',()=>confirmAction(r.enabled?'Regel pauzeren?':'Regel activeren?',r.name+' · '+when(r)+' · '+actionText(r),r.enabled?'Pauzeren':'Activeren',()=>update({op:'enable',id:r.id,enabled:!r.enabled},r.enabled?'Regel gepauzeerd.':'Regel geactiveerd.')),r.enabled?'':'tPrimary'));
     actions.append(button('Nu uitvoeren',()=>confirmAction('Nu uitvoeren?',actionText(r),'Uitvoeren',()=>update({op:'run',id:r.id},'Uitvoering aangevraagd. Controleer het resultaat in het logboek.'))));
     actions.append(button('Verwijderen',()=>confirmAction('Regel verwijderen?',r.name+' wordt van de computer verwijderd. De apparaten blijven gekoppeld.','Verwijderen',()=>update({op:'delete',id:r.id},'Regel verwijderd.')),'hubRemove'));
     tile.append(actions);content.append(tile)
   }
 }
 function edit(r){
   if(!model.devices.length){tell('Voeg eerst een apparaat toe.');return}
   if(r?.actions.some(a=>!model.devices.some(d=>d.id===a.id))){tell('Een apparaat ontbreekt. Herstel eerst de koppeling.');return}
   const title=el('input','');title.placeholder='Bijvoorbeeld Avondlicht';title.maxLength=60;title.value=r?.name||'';
   const mode=el('select','');mode.add(new Option('Vaste dagen en tijd','timed'));mode.add(new Option('Alleen handmatig starten','manual'));
   mode.value=r&&!r.at?'manual':'timed';
   const time=el('input','');time.type='time';time.value=r?.at||'';
   const week=el('div','','hubDays');
   days.forEach((day,i)=>{
     const b=button(day,()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true')));
     b.setAttribute('aria-pressed',String(r?.at?r.days.includes(i+1):true));week.append(b)
   });
   const times=card(label('Tijd op de computer',time),el('strong','Dagen'),week);
   mode.onchange=()=>{times.hidden=mode.value==='manual'};mode.onchange();
   const devices=card(el('strong','Wat wil je schakelen?'),tip('Kies voor maximaal 12 apparaten Aan of Uit.'));
   const selectors=model.devices.map(d=>{
     const pick=el('select',''),action=r?.actions.find(a=>a.id===d.id);
     for(const [v,t] of [['','Overslaan'],['on','Aan'],['off','Uit']])pick.add(new Option(t,v));
     pick.value=action?(action.on?'on':'off'):'';
     const l=label(d.name+' · '+deviceLabel(d),pick);l.className='hubSelect';devices.append(l);return [d,pick]
   });
   const save=()=>{
     const timed=mode.value==='timed';
     const rule={id:r?.id||'',name:title.value.trim(),at:timed?time.value:'',days:timed?Array.from(week.children).flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[i+1]:[]):[],
       actions:selectors.filter(([,p])=>p.value).map(([d,p])=>({id:d.id,on:p.value==='on'}))};
     if(!rule.name){title.focus();return tell('Vul de naam van de regel in.')}
     if(timed&&!rule.at){time.focus();return tell('Kies een tijdstip.')}
     if(timed&&!rule.days.length){week.firstChild.focus();return tell('Kies minstens één dag.')}
     if(!rule.actions.length||rule.actions.length>12)return tell('Kies 1 tot 12 apparaten.');
     update({op:'save',rule},timed?'Bewaard en nog inactief. Kies Activeren om deze regel te gebruiken.':'Scène bewaard. Kies Nu uitvoeren om haar te starten.')
   };
   content.replaceChildren(row(button('Terug',()=>render(model,'rules')),el('h3',r?'Regel wijzigen':'Nieuwe regel')),
     card(label('Naam van je regel',title),label('Wanneer',mode)),times,devices,
     tip('Na het bewaren staat de regel uit, ook bij een wijziging. Activeer een tijdschema daarna apart. Een scène start je altijd zelf.'),
     row(button('Regel bewaren',save,'tPrimary'),button('Annuleren',()=>render(model,'rules'))));
   area.scrollTop=0;tell('');title.focus({preventScroll:true})
 }
 function events(){
   content.append(row(button('Vernieuwen',()=>load())));
   if(!model.events.length)content.append(tip('Er zijn nog geen gebeurtenissen op de server.'));
   for(const e of model.events)content.append(card(name(e.label,e.time),tip(e.result)))
 }
 function connection(){
   select('lan');
   const command=(op,data={})=>run(async()=>{
     const result=await request({op:'lan.'+op,...data});if(!here())return;
     model=null;lan=result;
     connection()
   },android&&op==='pair'?'Vul de code op dit toestel in.':'Koppeling bijwerken…');
   if(android){
     tag.textContent='Android · Thuisnetwerk';
     if(lan.paired){
       headline('Computer gekoppeld',lan.ip+' · Verbind met hetzelfde thuisnetwerk om gedeelde apparaten te bedienen.');
       content.append(row(button('Apparaten openen',()=>load('devices'),'tPrimary'),button('Ontkoppelen',()=>confirmAction('Koppeling op dit toestel wissen?','De computer behoudt de overige koppelingen. Om alle toegang in te trekken, kies je op de computer Alle koppelingen intrekken.','Ontkoppelen',()=>command('unlink')))));
     }else{
       headline('Koppel je computer','Je kiest op je computer welke lampen en schakelaars je hier kunt bedienen.');
       content.append(card(el('strong','1 · Op de computer'),tip('Open Domoticaserver → Android. Schakel de lokale koppeling in op je thuisnetwerk en kies Koppelcode maken.'),
          el('strong','2 · Op dit toestel'),tip('Gebruik dezelfde wifi en vul de tijdelijke code alleen in op je eigen toestel.'),row(button('Computer koppelen',()=>command('pair'),'tPrimary'))));
     }
     return
   }
   tag.textContent='Android · Lokale toegang';
   headline(lan.running?'Koppeling actief':'Android koppelen',lan.running?
     lan.ip+' · Poort '+lan.port+' · '+lan.paired+' gekoppeld':
     'Je kunt individuele apparaten delen met Android-toestellen op je eigen thuisnetwerk.');
   if(lan.error)content.append(tip(lan.error));
   if(!lan.running){
     const addresses=el('select','');
     for(const ip of lan.ips||[])addresses.add(new Option(ip,ip));
     if(lan.enabled&&lan.ip)addresses.value=lan.ip;
     const enable=button('Koppeling inschakelen',()=>{
       const ip=addresses.value;
       if(!ip)return tell('Kies het adres van je computer op je thuisnetwerk.');
       confirmAction('Lokale koppeling inschakelen?',ip+' · Op deze computer wordt poort 8947 voor de app geopend. Alleen gekoppelde Android-toestellen krijgen toegang tot gedeelde apparaten. Gebruik een vertrouwd thuisnetwerk.','Inschakelen',()=>command('enable',{ip}))
     },'tPrimary');
     enable.disabled=!addresses.value;
     addresses.onchange=()=>{enable.disabled=!addresses.value};
     content.append(card(label('Adres van de computer op je thuisnetwerk',addresses),
      tip(addresses.value?'Laat je computer aan en kies straks bij Apparaten wat je wilt delen.':'Controleer of deze computer met je thuisnetwerk is verbonden.'),row(enable,button('Vernieuwen',()=>load('lan')))));
   }else{
     const tile=card(el('strong','Nieuw Android-toestel'),tip('Kies op je telefoon of tablet Domoticaserver → Computer koppelen. Gebruik de code binnen vijf minuten. Houd de code privé en open geen poorten op je router.'));
     if(lan.code){
       const code=el('code',lan.code,'hubCode');
       delete lan.code;
       const until=new Date(lan.expires*1000).toLocaleTimeString('nl-BE');
       tile.append(el('strong','Eenmalig geldig tot '+until),code);
       setTimeout(()=>{code.textContent='Code verlopen.'},Math.max(0,lan.expires*1000-Date.now()))
     }else if(lan.expires)tile.append(tip('Een code staat klaar. Als je een nieuwe maakt, vervalt de oude.'));
     const pair=()=>command('pair');
     tile.append(row(button(lan.expires?'Nieuwe code maken':'Koppelcode maken',()=>lan.expires?
       confirmAction('Koppelcode vervangen?','De vorige code vervalt meteen. Bestaande koppelingen blijven behouden.','Vervangen',pair):pair(),'tPrimary'),button('Vernieuwen',()=>load('lan'))));
     content.append(tile)
   }
   if(lan.enabled){
     const controls=row();
     if(lan.paired||lan.expires)controls.append(button('Alle koppelingen intrekken',()=>confirmAction('Alle koppelingen intrekken?','Alle Android-toestellen verliezen toegang. Een open koppelcode vervalt ook. De lokale service blijft beschikbaar.','Intrekken',()=>command('revoke'))));
     controls.append(button('Koppeling uitschakelen',()=>confirmAction('Lokale koppeling uitschakelen?','Dit stopt de lokale verbinding en wist alle gekoppelde Android-toestellen en open codes. Lokale tijdschema’s blijven bestaan.','Uitschakelen',()=>command('disable')),'hubRemove'));
     content.append(controls)
   }
 }
 if(desktop){
   const thermostat=el('div','');thermostat.id='heat-local50';area.append(thermostat);
   window.dispatchEvent(new CustomEvent('huis:heat-local50'))
 }
 tag.textContent='Verbinden';load();
}
/* end hub50 */
function open(k,control75=false){
 if(k==='editor55'){observe48(k);if(box.open)box.close();window.openHouseEditor55();return}
 if(k==='hub50'){observe48(k);return hub50()}
 if(!lookup(k))return;
 if(k==='heat'&&!control75)return extraHour75();
 if(k==='privacy48')return settings48();
 observe48(k);
 if(Object.prototype.hasOwnProperty.call(panelTypes,k))return srcPanel(k);
 if(k==='check')return check();
 if(k==='budget'&&!apple)return budget();
 if(apple&&k==='updates'){
  detail(k);area.append(line('p','Webapp 5.6.12 · Bij het openen controleert de webapp op nieuwe bestanden. Sluit de andere vensters van de app en laad opnieuw.'),btn('Opnieuw laden',async()=>{const r=await navigator.serviceWorker?.getRegistration();try{await r?.update()}catch{return report('Controleer je internetverbinding en probeer opnieuw.')}location.reload()}));return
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

;(() => {
  'use strict';
  // This menu opens only named providers. No tokens, speaker IDs or account data are saved.
  const providers=[
    ['spotify','Spotify','https://open.spotify.com/','SP'],
    ['soundcloud','SoundCloud','https://soundcloud.com/','SC'],
    ['youtube','YouTube Music','https://music.youtube.com/','YT'],
    ['apple','Apple Music','https://music.apple.com/','AM'],
    ['deezer','Deezer','https://www.deezer.com/','DZ'],
    ['tidal','TIDAL','https://listen.tidal.com/','TI']
  ];
  const ua=navigator.userAgent;
  const apk=location.origin==='https://appassets.androidplatform.net';
  const privateApp=!apk && /\bMijnHuis3D\//.test(ua) && /Android/.test(ua);
  const oldApp=privateApp && !ua.includes(' HuisAudio32');
  const android=apk || privateApp || /Android/.test(ua);
  const windows=/Windows NT/.test(ua);
  const apple=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  const mac=/Macintosh/.test(ua)&&!apple;
  const storage='huis.audio32.favorites';
  let sink='', label='', pcm=null, report=()=>{}, busy=false;
  const picker=window.isSecureContext && typeof navigator.mediaDevices?.selectAudioOutput==='function'
            && typeof HTMLMediaElement.prototype.setSinkId==='function';
  const radio=el=>el instanceof HTMLAudioElement &&
    (el.closest('#ewMedia')||el.getAttribute('src')?.startsWith('/api/radio/'));

  async function route(el,id) {
    if(typeof el?.setSinkId!=='function')return !id;
    try{await el.setSinkId(id);return true}catch{return false}
  }
  function follow(el){
    if(!sink)return;
    const id=sink;
    route(el,id).then(ok=>{
      if(!ok && id===sink)report('Het gekozen toestel is niet beschikbaar voor deze speler. Kies de uitvoer op je toestel.');
    });
  }
  // Also apply this choice after switching radio stations. Keep doorbell, alarms and cameras separate.
  document.addEventListener('play',e=>{if(radio(e.target))follow(e.target)},true);
  window.radioOutput32=ctx=>{pcm=ctx;follow(ctx)};

  function add(tag,parent,text,cls){
    const el=document.createElement(tag);
    if(cls)el.className=cls;
    if(text)el.textContent=text;
    parent.append(el);
    return el;
  }
  function action(parent,text,fn,cls=''){
    const el=add('button',parent,text,cls);el.type='button';
    el.addEventListener('click',fn);
    return el;
  }
  function link(parent,href,title,cls,local=false){
    const a=add('a',parent,title,cls);
    a.href=href;a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';
    a.target=local||apk||privateApp?'_self':'_blank';
    return a;
  }

  // A quiet half-second two-note chime, synthesized locally for the chosen HTML audio output.
  function chime(){
    const rate=22050,n=11025,bytes=new ArrayBuffer(44+n*2),data=new DataView(bytes);
    const word=(i,s)=>{for(let k=0;k<s.length;k++)data.setUint8(i+k,s.charCodeAt(k))};
    const int=(i,x)=>data.setUint32(i,x,true),short=(i,x)=>data.setUint16(i,x,true);
    word(0,'RIFF');int(4,36+2*n);word(8,'WAVEfmt ');int(16,16);short(20,1);short(22,1);
    int(24,rate);int(28,rate*2);short(32,2);short(34,16);word(36,'data');int(40,2*n);
    for(let i=0;i<n;i++){
      const t=i/rate,phase=t%.25;
      const gain=Math.min(1,phase*80,(.25-phase)*18);
      data.setInt16(44+2*i,4600*gain*Math.sin(2*Math.PI*phase*(t<.25?440:660)),true);
    }
    return new Blob([bytes],{type:'audio/wav'});
  }
  async function trySound(){
    const a=new Audio(),url=URL.createObjectURL(chime());
    try{
      if(sink && !(await route(a,sink)))throw Error();
      a.src=url;
      await new Promise((ok,fail)=>{
        const timeout=setTimeout(()=>fail(Error()),6000);
        const done=fn=>()=>{clearTimeout(timeout);fn()};
        a.onended=done(ok);a.onerror=done(fail);
        a.play().catch(done(fail));
      });
    } finally {a.pause();a.removeAttribute('src');a.load();URL.revokeObjectURL(url)}
  }

  window.renderAudio32=host=>{
    host.querySelector('.ppAudio32')?.remove();
    const box=add('section',host,'','ppAudio32');
    box.setAttribute('aria-label','Muziek en Bluetooth');
    const card=add('section',box,'','ppAOutput');
    add('h3',card,'Geluid op dit toestel');
    const active=add('p',card,'','ppADevice');
    const row=add('div',card,'','ppAControls');
    const message=add('p',card,'','ppANote');message.setAttribute('role','status');
    let choose,reset;
    const test=action(row,'Test geluid',async()=>{
      if(busy)return;
      busy=true;report('Er klinken twee korte tonen.');
      try{await trySound();report('Test afgespeeld. Hoor je niets? Controleer je mediavolume en de geluidsuitvoer.')}
      catch{report('Testen lukte niet. Controleer de verbinding en kies je luidspreker opnieuw.')}
      finally{busy=false;report()}
    },'ppAPlay');
    if(picker){
      choose=action(row,'Kies luidspreker',()=>select(false));
      reset=action(row,'Gebruik standaard',()=>select(true));
    }
    report=msg=>{
      active.textContent=sink?(label||'Gekozen luidspreker'):'Standaarduitvoer van dit toestel';
      if(msg!==undefined)message.textContent=msg;
      test.disabled=busy;
      if(picker){choose.disabled=busy;reset.disabled=busy;reset.hidden=!sink}
    };
    report(picker?'Je keuze geldt voor de radio en testtoon in dit venster.':'Kies de geluidsuitvoer in de instellingen van je toestel.');
    async function select(useDefault){
      if(busy)return;
      busy=true;report('Uitvoer kiezen…');
      try{
        const device=useDefault?{deviceId:'',label:''}:await navigator.mediaDevices.selectAudioOutput();
        if(typeof device?.deviceId!=='string')throw Error();
        const id=device.deviceId;
        if(!await route(new Audio(),id))throw Error();
        sink=id;label=device.label||'';
        const sources=Array.from(document.querySelectorAll('audio')).filter(radio);
        if(pcm && pcm.state!=='closed'&&typeof pcm.setSinkId==='function')sources.push(pcm);
        const results=await Promise.all(sources.map(el=>route(el,id)));
        report(results.every(Boolean)?'Uitvoer ingesteld. Tik op Test geluid om te luisteren.':
          'De actieve speler kon niet overschakelen. Kies de uitvoer in je systeeminstellingen.');
      }catch{report('Geen andere uitvoer ingesteld. Geef toegang of kies de luidspreker op je toestel.')}
      finally{busy=false;report()}
    }

    const details=add('details',card,'','ppABluetooth');
    add('summary',details,'Bluetooth-toestel toevoegen');
    const path=windows?'Instellingen → Bluetooth en apparaten → Apparaat toevoegen':
      android?'Instellingen → Verbonden apparaten → Nieuw apparaat koppelen':
      apple?'Instellingen → Bluetooth → Andere apparaten':
      mac?'Systeeminstellingen → Bluetooth → Apparaten in de buurt':'Instellingen → Bluetooth';
    add('p',details,'Zet je luidspreker of hoofdtelefoon in de koppelstand. Ga naar '+path+' en kies de naam van je toestel.');
    if(windows)link(details,'ms-settings:bluetooth','Open Bluetooth','ppABtLink',true);
    if(apk||privateApp&&!oldApp)link(details,apk?'/audio32-bluetooth':'/tablet/open/audio32-bluetooth','Open Bluetooth','ppABtLink',true);
    add('p',details,'Selecteer het toestel als geluidsuitvoer en speel de testtoon af. Muziekdiensten gebruiken de uitvoer van hun eigen app of je systeem.');

    add('h3',box,'Muziekdiensten');
    add('p',box,oldApp?'Spotify is beschikbaar. Voor meer diensten heb je de bijgewerkte Android-app nodig.':
      'Open de dienst in je browser of de bijbehorende app. Tik op de ster om een favoriet vooraan te zetten.');
    const grid=add('div',box,'','ppAProviders');
    const fav=new Set();
    try{
      const saved=JSON.parse(localStorage.getItem(storage));
      if(Array.isArray(saved))for(const [id] of providers)if(saved.includes(id))fav.add(id);
    }catch{}
    function paint(focus){
      grid.replaceChildren();
      for(const [id,name,url,initials] of providers.slice().sort((a,b)=>Number(fav.has(b[0]))-Number(fav.has(a[0])))){
        if(oldApp&&id!=='spotify')continue;
        const entry=add('div',grid,'','ppAEntry');entry.dataset.provider=id;
        const destination=privateApp?'/tablet/open/'+(oldApp?'spotify':'audio32-'+id):url;
        const main=link(entry,destination,'','ppAService');
        add('span',main,initials,'ppAIcon').setAttribute('aria-hidden','true');
        add('span',main,name);
        const pin=action(entry,fav.has(id)?'★':'☆',()=>{
          if(fav.has(id))fav.delete(id);else fav.add(id);
          try{localStorage.setItem(storage,JSON.stringify([...fav]))}
          catch{report('Favorieten blijven alleen in dit venster bewaard.')}
          paint(id);
        },'ppAFav');
        pin.setAttribute('aria-label',name+' als favoriet');pin.setAttribute('aria-pressed',String(fav.has(id)));
        if(focus===id)pin.focus({preventScroll:true});
      }
    }
    paint();
  };
})();

;
(() => {
  'use strict';
  const warning='Let op. U bevindt zich op privéterrein. Wilt u het terrein verlaten?';
  const fields=[
    ['sensor','Persoonsdetectie van de camera','binary_sensor.persoon'],
    ['mobile','Meldactie van je telefoon','notify.mobile_app_telefoon'],
    ['speaker','Cameraluidspreker met ondersteuning voor spraak','media_player.camera'],
    ['voice','Nederlandstalige spraakdienst','tts.stem']
  ];

  function generate({sensor,mobile,speaker,voice},residents){
    const people=JSON.stringify(residents.map(row=>row[0]));
    const pairs=JSON.stringify(residents);
    const check=[
      "{% set people = "+people+" %}",
      "{% set pairs = "+pairs+" %}",
      "{% set ns = namespace(ok=true) %}",
      "{% set stamp = as_timestamp(now()) %}",
      "{% for person, trackers in pairs %}",
      "  {% set linked = state_attr(person, 'device_trackers') %}",
      "  {% if not is_state(person, 'not_home') or state_attr(person, 'source') not in trackers",
      "        or (linked is not none and (linked | sort) != (trackers | sort)) %}",
      "    {% set ns.ok = false %}",
      "  {% endif %}",
      "  {% for tracker in trackers %}",
      "    {% if not is_state(tracker, 'not_home') or not (0 <= stamp - as_timestamp(states[tracker].last_reported, 0) <= 900) %}",
      "      {% set ns.ok = false %}",
      "    {% endif %}",
      "  {% endfor %}",
      "{% endfor %}",
      "{{ trigger is defined and trigger.platform | default('') == 'state'",
      "   and trigger.entity_id == '"+sensor+"' and is_state('"+sensor+"', 'on')",
      "   and trigger.to_state is defined and trigger.to_state is not none",
      "   and trigger.to_state.last_changed == states['"+sensor+"'].last_changed",
      "   and 0 <= stamp - as_timestamp(trigger.to_state.last_changed, 0) <= 30",
      "   and is_state('zone.home', '0') and ns.ok",
      "   and (states.person | map(attribute='entity_id') | sort) == (people | sort) }}"
    ];
    const guard=["  - condition: template","    value_template: >-",...check.map(line=>"      "+line)];
    return [
      'alias: "Mijn Huis 3D · Persoon bij afwezigheid"',
      'description: "Alle bewoners weg, persoonsdetectie en maximaal één waarschuwing per vijf minuten."',
      'mode: single',
      'max_exceeded: silent',
      'triggers:',
      '  - trigger: state',
      '    entity_id: '+sensor,
      '    from: "off"',
      '    to: "on"',
      '    for: "00:00:02"',
      'conditions:',
      '  - condition: template',
      '    value_template: >-',
      "      {% set last = this.attributes.last_triggered | default(none) %}",
      "      {{ last is none or as_timestamp(now()) - as_timestamp(last) >= 300 }}",
      ...guard,
      'actions:',
      ...guard,
      '  - action: '+mobile,
      '    data:',
      '      title: "Mijn Huis 3D"',
      '      message: "De camera heeft een persoon gedetecteerd. Controleer het livebeeld."',
      ...guard,
      '  - action: tts.speak',
      '    target:',
      '      entity_id: '+voice,
      '    data:',
      '      media_player_entity_id: '+speaker,
      '      cache: false',
      '      message: '+JSON.stringify(warning),
      '  - delay: "00:05:00"',
      ''
    ].join('\n');
  }

  window.renderAway32=function(host){
    const page=document.createElement('section');
    host.replaceChildren(page);
    page.innerHTML=[
      '<h3>Persoon gezien als je weg bent</h3>',
      '<p>Maak hier een automatisering voor Home Assistant. Dit scherm bewaart geen gegevens en schakelt zelf niets in.</p>',
      '<p><strong>1 · Controleer je camera</strong><br>Gebruik een sensor die alleen personen detecteert en minstens twee seconden actief blijft. Voor spraak moet de camera in Home Assistant als mediaspeler werken met <code>tts.speak</code>. Alleen livebeeld of een microfoon volstaat niet.</p>',
      '<p>Bij detectie krijg je een telefoonmelding. De luidspreker zegt daarna één keer “'+warning+'”</p>',
      '<p>Neem de entiteits-ID’s en meldactie over uit Ontwikkelaarstools in Home Assistant. Gebruik geen wachtwoorden of adressen.</p>',
      ...fields.map(([id,text,example])=>'<label>'+text+'<input autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="160" data-away="'+id+'" placeholder="'+example+'"></label>'),
      '<p><strong>2 · Voeg alle bewoners toe</strong><br>Neem alle personen uit Home Assistant op. Vul per persoon alle gekoppelde tracker-ID’s in, gescheiden door komma’s.</p>',
      '<div data-residents></div>',
      '<button type="button" data-add>+ Bewoner toevoegen</button>',
      '<p>Alleen bij nul personen in zone.home en de status not_home voor elke bewoner en tracker. Een ontbrekende bewoner, onbekende status, andere zone of tracker zonder melding in de laatste 15 minuten blokkeert de actie. Bezoekers zonder tracker kan Home Assistant missen.</p>',
      '<p><strong>3 · Controleer de instellingen</strong><br>Maximaal één melding per vijf minuten. Vlak voor de spraak controleert Home Assistant opnieuw of iedereen weg is.</p>',
      '<div class="c32row"><button type="button" data-build>Maak automatisering</button></div>',
      '<p role="status" aria-live="polite"></p>',
      '<div data-output hidden><label>Automatisering voor Home Assistant<textarea readonly rows="9" cols="25" spellcheck="false" aria-label="YAML voor Home Assistant"></textarea></label>',
      '<button type="button" data-copy>Kopieer YAML</button>',
      '<p><strong>4 · Plaats in Home Assistant</strong><br>Ga naar Instellingen → Automatiseringen en scènes → Automatisering maken. Maak een lege automatisering, open het menu en kies Bewerken in YAML. Plak de tekst, controleer alle namen en sla op. Pas daar wordt de regel actief.</p>',
      '<p>Test op een afgesproken moment met een echte persoonsdetectie. Bekijk de uitvoering in Traces. Handmatig acties starten wordt geblokkeerd. Pauzeer de regel in Home Assistant als er gasten zijn.</p></div>'
    ].join('');
    const get=s=>page.querySelector(s), group=get('[data-residents]'), note=get('[role=status]'),
          result=get('[data-output]'), output=get('textarea');
    function reset(){
      result.hidden=true;output.value='';note.textContent='';
    }
    function add(){
      reset();
      const row=document.createElement('fieldset');
      row.innerHTML='<legend>Bewoner</legend><label>Persoon<input data-id autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="160" placeholder="person.bewoner"></label><label>Locatietrackers<input data-track autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="900" placeholder="device_tracker.telefoon"></label><button type="button">Verwijder bewoner</button>';
      row.querySelector('button').onclick=()=>{
        if(group.childElementCount===1){note.textContent='Er is minstens één bewoner nodig.';return}
        row.remove();reset();
      };
      group.append(row);return row.querySelector('input');
    }
    add();
    get('[data-add]').onclick=()=>add().focus();
    page.addEventListener('input',reset);
    const valid=(id,domain)=>id.startsWith(domain+'.')&&/^[a-z_]+\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(id)&&id.length<=160;
    function error(el,text){note.textContent=text;el.focus()}
    get('[data-build]').onclick=()=>{
      reset();
      const data={},people=[],seen=new Set();
      for(const [id,,example] of fields){
        const el=get('[data-away="'+id+'"]'),value=el.value.trim(),domain=example.split('.')[0];
        if(!valid(value,domain)||(id==='mobile'&&!/^notify\.mobile_app_[a-z0-9]/.test(value)))
          return error(el,'Controleer dit veld. Voorbeeld '+example);
        data[id]=value;
      }
      for(const row of group.children){
        const who=row.querySelector('[data-id]'),list=row.querySelector('[data-track]');
        const person=who.value.trim(),trackers=list.value.split(',').map(s=>s.trim());
        if(!valid(person,'person')||seen.has(person))return error(who,'Vul elke bewoner één keer in met person. als begin.');
        seen.add(person);
        for(const tracker of trackers){
          if(!valid(tracker,'device_tracker')||seen.has(tracker))return error(list,'Vul elke tracker één keer in met device_tracker. als begin.');
          seen.add(tracker);
        }
        people.push([person,trackers]);
      }
      if(!people.length){note.textContent='Voeg minstens één bewoner toe.';return}
      output.value=generate(data,people);
      result.hidden=false;note.textContent='De tekst staat klaar. Controleer de regel in Home Assistant.';
    };
    get('[data-copy]').onclick=async()=>{
      const text=output.value;
      if(!text)return;
      try{
        await navigator.clipboard.writeText(text);
        if(output.value===text)note.textContent='Gekopieerd. Plak de tekst in Home Assistant.';
      }catch{
        if(output.value!==text)return;
        output.focus();output.select();note.textContent='Tekst geselecteerd. Kies Kopiëren om verder te gaan.';
      }
    };
  };
})();

;
;(()=>{
'use strict';
const by=id=>document.getElementById(id);
const local=()=>window.privateHome32,apple=()=>!!by('houseTitle')&&!!by('tabs');
const scope=()=>local()?'pc':window.huisToolScope?.()||'';
const signals=()=>local()?.signals()||window.huisToolSources?.()||[];
const allowed=id=>local()?signals().some(v=>v.id===id):!!window.huisToolSelected?.(id)||signals().some(r=>r.id===id&&['sensor','binary_sensor','climate'].includes(r.kind));
const kinds={
 camera:['IP-camera','Kies ONVIF of RTSP volgens de handleiding. Voeg de camera in Home Assistant toe, controleer het beeld en selecteer daarna de videobron hier. Een IP-adres alleen geeft geen toegang.'],
 server:['Server of NAS','Gebruik het lokale IPv4-adres van de server. Je bewaart hier alleen een snelkoppeling. Kies HTTPS als je server dit ondersteunt. Voer geen wachtwoord in.'],
 niko:['Niko Home Control I','Gebruik in Home Assistant de integratie Niko Home Control voor generatie I. Geef het lokale adres van de controller op.'],
 niko2:['Niko Home Control II','Activeer de Hobby API via Niko. Gebruik een compatibele Home Assistant-koppeling voor generatie II, bijvoorbeeld de community-integratie via MQTT.'],
 ipb:['IPBuilding','Een IPBox met de lokale REST-interface kan via de community-integratie HA-IPBuilding in Home Assistant komen. Gebruik alleen je thuisnetwerk.'],
 qbus:['Qbus','Koppel de Qbus MQTT Gateway aan je MQTT-server. Voeg MQTT en Qbus toe aan Home Assistant en controleer de apparaten.'],
 bt:['Bluetooth-sensor','Voeg een ondersteund apparaat in Home Assistant toe via Bluetooth of een Bluetooth-proxy en de integratie van de fabrikant. Voor een hoofdtelefoon kies je Muziek & Bluetooth.'],
 tv:['Tv of luidspreker','Verbind de tv of luidspreker met je thuisnetwerk. Gebruik in Home Assistant bijvoorbeeld Google Cast, LG webOS, Samsung Smart TV, Sonos of Spotify. Bevestig zo nodig op je tv.']
};
const make=(tag,label,cls)=>{const n=document.createElement(tag);if(label!=null)n.textContent=label;if(cls)n.className=cls;return n};
function button(label,fn,cls){const b=make('button',label,cls);b.type='button';b.onclick=fn;return b}
function field(name,n){const l=make('label',name);l.append(n);return l}
function select(items,val){const n=make('select');for(const [k,v] of items)n.add(new Option(v,k));if(items.some(([k])=>k===val))n.value=val;return n}
function input(val,hint,len){const n=make('input');n.type='text';n.placeholder=hint;n.value=val||'';n.maxLength=len;n.autocomplete='off';n.spellcheck=false;return n}
function privateIP(str){
 if(!/^(?:0|[1-9]\d{0,2})(?:\.(?:0|[1-9]\d{0,2})){3}$/.test(str))return false;
 const a=str.split('.').map(Number);
 return a.every(n=>n<256)&&(a[0]===10||a[0]===172&&a[1]>=16&&a[1]<=31||a[0]===192&&a[1]===168)
}
const profiles={generic:'Eigen server',nas:'NAS',synology:'Synology NAS'};
function serverURL(ip,port,protocol){
 if(typeof ip!=='string'||!privateIP(ip)||typeof port!=='string'||(port!==''&&(!/^[1-9]\d{0,4}$/.test(port)||Number(port)>65535)))return '';
 if(protocol!=='https'&&protocol!=='http')return '';
 return protocol+'://'+ip+(port?':'+port:'')+'/';
}
function validServer(x){
 return x.kind!=='server'||(typeof x.profile==='string'&&Object.hasOwn(profiles,x.profile)&&!!serverURL(x.ip,x.port,x.protocol))
}
function serverActions(line,x,isCurrent){
 const address=serverURL(x.ip,x.port,x.protocol);
 if(!address)return;
 // Neither the private nor public Android WebView allows arbitrary local browser links.
 const webview=location.origin==='https://appassets.androidplatform.net'||/\bMijnHuis3D\/|;\s*wv\b/.test(navigator.userAgent);
 if(!webview)line.append(button('Open beheer',e=>{
  if(!e.isTrusted||!isCurrent())return;
  if(x.protocol==='http'&&!confirm('Open '+address+' zonder versleuteling? Gebruik alleen een vertrouwd thuisnetwerk.'))return;
  window.open(address,'_blank','noopener,noreferrer');
 },'c32primary'));
 line.append(button('Adres kopiëren',async e=>{
  if(!e.isTrusted||!isCurrent())return;
  try{
   await navigator.clipboard.writeText(address);
   if(isCurrent())msg.textContent='Adres gekopieerd. Plak het in je browser op je thuisnetwerk.';
  }catch{
   if(!isCurrent())return;
   const copy=input(address,'',80);copy.readOnly=true;
   msg.replaceChildren(field('Kopieer dit adres naar je browser',copy));copy.focus();copy.select();
  }
 },webview?'c32primary':''));
}
function key(){return (apple()?'mh.ios.home.v1.':'portalpc.')+'links32.'+(local()?'local':scope()||'setup')}
function read(){
 try{return JSON.parse(localStorage.getItem(key())||'[]').filter(v=>v&&Object.hasOwn(kinds,v.kind)&&typeof v.name==='string'&&typeof v.id==='string'&&(!v.ip||privateIP(v.ip))&&validServer(v)).slice(0,60)}
 catch{return []}
}
function persist(entries){try{localStorage.setItem(key(),JSON.stringify(entries));return true}catch{return false}}
function compatible(k,r){
 if(k==='server')return ['sensor','binary_sensor'].includes(r.kind);
 return k==='camera'?r.kind==='camera':k==='tv'?r.kind==='media_player':['light','switch','sensor','binary_sensor','climate'].includes(r.kind)
}
const fb='Controleer eerst je koppeling en de gekozen bron.';
const tr={on:'Aan',off:'Uit',unavailable:'Niet beschikbaar',unknown:'Onbekend',playing:'Speelt',paused:'Gepauzeerd',idle:'In rust',streaming:'Stream actief',standby:'Stand-by',recording:'Neemt op'};
let box,body,title,msg,view,session='',cameFrom='',timer;
function navigate(fn){
 box.close();by('tool31')?.close();fn()
}
function ha(){
 navigate(()=>{if(local())local().go('devices');else by(apple()?'linkStatus':'haOpen')?.click()})
}
function base(type,label){
 if(!box){
  box=make('dialog');box.id='connect32';box.setAttribute('aria-labelledby','c32title');
  const top=make('div',null,'c32top'),h=make('div');
  title=make('h2');title.id='c32title';
  h.append(make('small','MIJN HUIS 3D   /   5.6.12'),title);
  const close=button('Sluiten',()=>box.close());close.id='c32close';top.append(h,close);
  body=make('div',null,'c32body');msg=make('p',null,'c32status');msg.setAttribute('role','status');
  box.append(top,body,msg);document.body.append(box);
  box.addEventListener('close',()=>{clearInterval(timer);if(!box.open)body.replaceChildren()});
  box.addEventListener('cancel',e=>{if(view==='edit'){e.preventDefault();list()}});
  window.addEventListener('huis-sources',()=>{if(box.open&&view==='list')fill()});
  window.addEventListener('huis-bezoek',()=>{if(box.open)box.close()});
 }
 clearInterval(timer);view=type;session=scope();title.textContent=label;body.replaceChildren();msg.textContent='';
 if(!box.open)box.showModal();
 body.scrollTop=0;by('c32close').focus({preventScroll:true})
}
function audio(){
 base('audio','Muziek & Bluetooth');
 body.append(button('Tv of luidspreker toevoegen',()=>edit(-1,'tv'),'c32primary'),button('Mijn apparaten',list));
 window.renderAudio32?.(body)
}
// Camera schedules are local drafts. No API credentials, uploads or unattended writes.
const cameraTypes41={motion:'Beweging',person:'Persoonsalarm',record:'Opnames'};
const dayNames41=['Ma','Di','Wo','Do','Vr','Za','Zo'];
const entity41=(v,prefix)=>typeof v==='string'&&v.length<=150&&v.startsWith(prefix)&&/^[a-z_]+\.[a-z0-9]+(?:_[a-z0-9]+)*$/.test(v)&&!/\s/.test(v);
function issue41(plan){
 if(!plan||!entity41(plan.camera,'camera.'))return 'Vul de camera-ID uit Home Assistant in, bijvoorbeeld camera.tuin.';
 if(typeof plan.kind!=='string'||!Object.hasOwn(cameraTypes41,plan.kind))return 'Kies een functie.';
 if(!entity41(plan.sensor,'binary_sensor.'))return 'Gebruik een binaire sensor van deze camera.';
 if(plan.kind!=='record'&&!entity41(plan.mobile,'notify.mobile_app_'))return 'Controleer de meldactie van je telefoon.';
 if(!Array.isArray(plan.slots)||!plan.slots.length||plan.slots.length>8)return 'Kies één tot acht tijdvakken.';
 for(const s of plan.slots){
  if(!s||!Array.isArray(s.days)||!s.days.length||s.days.length>7||!s.days.every(d=>Number.isInteger(d)&&d>=0&&d<=6))return 'Kies minstens één begindag per tijdvak.';
  if(![s.start,s.end].every(v=>typeof v==='string'&&v.length===5&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(v)))return 'Vul een geldige begin- en eindtijd in.';
  if(s.start===s.end)return 'Kies twee verschillende tijden.';
 }
 return ''
}
function automation41(p){
 const issue=issue41(p);
 if(issue)throw Error(issue);
 const record=p.kind==='record', title=cameraTypes41[p.kind]+' · '+p.camera;
 const minute=s=>60*Number(s.slice(0,2))+Number(s.slice(3));
 // 0 is Monday. For overnight schedules the early hours belong to the previous day.
 function during(t){
  return '('+p.slots.map(({days,start,end})=>{
   const d=t+'.weekday()',m='('+t+'.hour * 60 + '+t+'.minute)',ids=JSON.stringify(days),a=minute(start),b=minute(end);
   return a<b?'('+d+' in '+ids+' and '+a+' <= '+m+' < '+b+')':
    '(('+d+' in '+ids+' and '+m+' >= '+a+') or (('+d+' + 6) % 7 in '+ids+' and '+m+' < '+b+'))'
  }).join(' or ')+')'
 }
 const guard=[
  '  - condition: template',
  '    value_template: >-',
  '      {% set t = now() %}',
  ...(record?['      {% set finish = as_local(as_datetime(as_timestamp(t) + 30)) %}']:[]),
  "      {{ trigger is defined and trigger.platform | default('') == 'state'",
  "         and trigger.entity_id == '"+p.sensor+"'",
  '         and '+during('t'),
  ...(record?['         and '+during('finish')]:[]),
  '      }}'
 ];
 return [
  'alias: '+JSON.stringify('Mijn Huis 3D · '+title),
  'mode: single',
  'max_exceeded: silent',
  'triggers:',
  '  - trigger: state',
  '    entity_id: '+p.sensor,
  '    from: "off"',
  '    to: "on"',
  'conditions:',...guard,
  'actions:',...guard,
  ...(record?[
   '  - action: camera.record',
   '    target:',
   '      entity_id: '+p.camera,
   '    data:',
   '      duration: 30',
   '      lookback: 0',
   '      filename: "/media/huis_'+p.camera.slice(7)+'_{{ now().strftime(\'%Y%m%d-%H%M%S-%z\') }}.mp4"'
  ]:[
   '  - action: '+p.mobile,
   '    data:',
   '      title: "Mijn Huis 3D"',
   '      message: '+JSON.stringify(title+'. Controleer het camerabeeld.')
  ]),
  '  - delay: "00:00:30"',
  ''
 ].join('\n')
}
// End of standalone automation generator.
function schedule41(selected){
 base('camera41','Cameraschema’s');
 const store=key()+'.camera41',valid=()=>view==='camera41'&&box.open&&scope()===session&&key()+'.camera41'===store;
 const safe=()=>{
  if(valid())return true;
  if(view==='camera41')msg.textContent='Woning gewijzigd. Open Cameraschema’s opnieuw.';
  return false
 };
 const load=()=>{
  const data=JSON.parse(localStorage.getItem(store)||'[]');
  if(!Array.isArray(data)||data.length>120||data.some(x=>issue41(x)))throw Error();
  return data
 };
 let plans,blocked=false;
 try{plans=load()}catch{plans=[];blocked=true}
 const initial=typeof selected==='string'?plans.find(p=>p.camera+'|'+p.kind===selected):null;
 const line=(...children)=>{const div=make('div',null,'c32row');div.append(...children);return div};
 const explain=make('p','Maak een voorstel voor je eigen Home Assistant. Eén regel per camera en functie. Alleen in Home Assistant kun je de bewaking inschakelen of stoppen.');
 body.append(explain);
 if(blocked)body.append(make('p','Lokale opslag niet beschikbaar. Je kunt nog wel een automatisering maken.'));
 if(!session)body.append(make('p','Zonder gekoppelde woning bewaar je voorstellen apart op dit toestel. Koppel eerst je woning om ze bij die woning te bewaren.'));
 function unique(p){return p.camera+'|'+p.kind}
 if(plans.length){
  const list=select([['','Nieuw voorstel'],...plans.map(p=>[unique(p),p.camera+' · '+cameraTypes41[p.kind]])],initial?unique(initial):'');
  list.onchange=()=>{if(safe())schedule41(list.value)};
  body.append(field('Lokale voorstellen',list))
 }
 const camera=input(initial?.camera,'camera.tuin',150), sensor=input(initial?.sensor,'binary_sensor.tuin_beweging',150);
 const mobile=input(initial?.mobile,'notify.mobile_app_telefoon',150);
 for(const el of [camera,sensor,mobile])el.autocapitalize='none';
 const kinds=select(Object.entries(cameraTypes41),initial?.kind||'motion');
 const example=make('p'),section=make('section',null,'c32card');
 function known(el,domain,label){
  const options=signals().filter(r=>entity41(r.id,domain)).map(r=>[r.id,r.id]);
  if(!options.length)return;
  const source=select([['','Kies een bron…'],...options],'');
  section.append(field(label,source));
  source.onchange=()=>{if(safe()&&source.value){el.value=source.value;source.value='';reset()}}
 }
 known(camera,'camera.','Camera uit Home Assistant');
 section.append(field('Camera-ID',camera),field('Functie',kinds),example);
 known(sensor,'binary_sensor.','Sensor uit Home Assistant');
 const phone=field('Meldactie van je telefoon',mobile);
 section.append(field('Sensor-ID',sensor),phone);
 body.append(section,make('h3','Wanneer?'),make('p','Kies de dagen waarop het tijdvak begint. Van 23.00 tot 06.00 loopt door tot de volgende ochtend. Home Assistant gebruikt zijn lokale tijd.'));
 const slots=make('div'),fields=[];
 const result=make('div',null,'c32card'),output=make('textarea');
 output.readOnly=true;output.rows=9;output.spellcheck=false;result.hidden=true;
 function reset(){result.hidden=true;output.value='';msg.textContent=''}
 function update(){
  const kind=kinds.value;
  phone.hidden=kind==='record';
  sensor.placeholder=kind==='person'?'binary_sensor.tuin_persoon':'binary_sensor.tuin_beweging';
  example.textContent=kind==='record'?'Gebruik de bewegingssensor en een camera met camera.record. Doelduur 30 seconden. Duur en geluid hangen van de bron af. Controleer de map /media, toegang en bewaartermijn. Verwijder zelf oude clips.':
   (kind==='person'?'Gebruik een aparte persoonsdetector. Een gewone bewegingssensor herkent geen personen. Meldingen werken ook als iemand thuis is.':'Gebruik de bewegingssensor van deze camera. De telefoon heeft de Home Assistant-app nodig.');
  reset()
 }
 kinds.onchange=()=>{sensor.value='';update()};update();
 function add(slot={days:[0,1,2,3,4,5,6],start:'23:00',end:'06:00'}){
  reset();
  if(fields.length>=8){msg.textContent='Maximaal acht tijdvakken per functie.';return}
  const card=make('section',null,'c32card'),start=make('input'),end=make('input');
  for(const k of [start,end])k.type='time';
  start.value=slot.start;end.value=slot.end;
  const days=dayNames41.map((d,i)=>{
   const b=button(d,()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));reset()});
   b.setAttribute('aria-pressed',String(slot.days.includes(i)));return b
  });
  const row=()=>({days:days.flatMap((b,i)=>b.getAttribute('aria-pressed')==='true'?[i]:[]),start:start.value,end:end.value});
  fields.push(row);
  card.append(line(...days,button('Elke dag',()=>{days.forEach(b=>b.setAttribute('aria-pressed','true'));reset()})),line(field('Van',start),field('Tot',end)),button('Tijdvak wissen',()=>{
   reset();
   if(fields.length===1){msg.textContent='Behoud minstens één tijdvak.';return}
   fields.splice(fields.indexOf(row),1);card.remove()
  }));
  slots.append(card)
 }
 if(initial)initial.slots.forEach(add);else add();
 for(const part of [section,slots]){
  part.addEventListener('input',reset);part.addEventListener('change',reset)
 }
 function readPlan(){
  reset();if(!safe())return;
  const p={camera:camera.value.trim(),sensor:sensor.value.trim(),kind:kinds.value,mobile:phone.hidden?'':mobile.value.trim(),slots:fields.map(fn=>fn())};
  const err=issue41(p);
  if(err){msg.textContent=err;return}
  return p
 }
 function change(p,remove=false,confirmed=false){
  if(!p||!safe())return;
  try{
   const fresh=load(),key=unique(p),old=fresh.find(v=>unique(v)===key);
   if(JSON.stringify(old)!==JSON.stringify(plans.find(v=>unique(v)===key))){
    msg.textContent='Voorstel gewijzigd op dit toestel. Open het opnieuw.';return
   }
   if((remove||old)&&!confirmed){
    msg.replaceChildren(make('span',remove?'Alleen dit voorstel wissen? De regel in Home Assistant blijft bestaan.':'Het lokale voorstel voor '+p.camera+' · '+cameraTypes41[p.kind]+' vervangen?'),
     line(button('Bevestigen',()=>change(p,remove,true)),button('Annuleren',reset)));
    return
   }
   const next=fresh.filter(v=>unique(v)!==key);
   if(!remove)next.push(p);
   if(next.length>120){msg.textContent='Wis eerst een oud voorstel.';return}
   localStorage.setItem(store,JSON.stringify(next));
   schedule41(remove?'':key);
   msg.textContent=remove?'Lokaal gewist. De regel in Home Assistant blijft bestaan.':'Lokaal bewaard. Maak en plaats de automatisering ook in Home Assistant.'
  }catch{msg.textContent='Bewaren mislukt. Controleer de lokale opslag.'}
 }
 const save=button('Bewaar voorstel',()=>change(readPlan()));save.disabled=blocked;
 const build=button('Maak automatisering',()=>{
  const plan=readPlan();if(!plan)return;
  output.value=automation41(plan);result.hidden=false;result.scrollIntoView({block:'nearest'});
  msg.textContent='Controleer de tekst. De regel is nog niet ingeschakeld.'
 },'c32primary');
 body.append(slots,line(button('+ Tijdvak',()=>add())),line(save,build));
 if(initial)body.append(button('Opgeslagen voorstel wissen',()=>change(initial,true)));
 const copy=button('Kopieer YAML',async()=>{
  if(!safe()||!output.value)return;
  const text=output.value;
  try{
   await navigator.clipboard.writeText(text);
   if(output.value===text&&valid())msg.textContent='Gekopieerd. Plak de tekst in Home Assistant.'
  }catch{
   if(output.value!==text||!valid())return;
   output.focus();output.select();msg.textContent='De tekst is geselecteerd. Kies Kopiëren.'
  }
 });
 result.append(field('YAML voor Home Assistant',output),copy,make('p','Open in Home Assistant Instellingen → Automatiseringen en scènes. Maak een lege automatisering of vervang de vorige regel voor dezelfde camera en functie. Kies Bewerken in YAML en plak de tekst. Controleer en bewaar. Test met een echte sensor en controleer de uitvoering in Traces.'));
 body.append(result)
}

function away(){
 base('away','Alleen bij personen');body.append(button('Mijn apparaten',list));
 window.renderAway32?.(body)
}

function directButton37(){
 const b=button('',direct37,'direct37');
 b.append(make('strong','＋ Toestel toevoegen'),make('span','Zonder Google'));
 return b
}
function local40(){
 base('domotica','Lokale domotica');
 body.append(make('p','Op iPhone en iPad loopt de bediening via je eigen Home Assistant. Koppel de installatie daar op je lokale netwerk. Open daarna Koppelingen in deze webapp en kies je lampen en schakelaars.'));
 for(const k of ['qbus','niko','niko2','ipb']){
  const [name,hint]=kinds[k];
  body.append(make('h3',name),make('p',hint));
 }
 body.append(button('Koppelingen openen',ha,'c32primary'),button('IP-adres bewaren',()=>edit(-1,'niko')));
}

function direct37(){
 base('direct','Toestel toevoegen');
 body.append(make('p','Je hebt geen Google-account of Google Home nodig. Kies een verbinding voor je eigen woning.'));
 function option(label,hint,fn){
  const b=button('',fn,'route37');
  b.append(make('strong',label),make('span',hint));
  body.append(b)
 }
 if(!apple()){
  body.append(make('h3','Rechtstreeks op je thuisnetwerk'));
  const device=driver=>{
   if(!window.openOwnDevice37||!window.openOwnSetup37){msg.textContent='Woning nog niet geladen. Probeer opnieuw.';return}
   navigate(()=>window.openOwnDevice37(driver))
  };
  option('Philips Hue','Stel je Hue Bridge in of haal je lampen en stekkers op.',()=>device('hue'));
  option('Shelly Gen2+','Voeg een lamp of relais toe met het lokale IP-adres en kanaal.',()=>device('shelly'));
  if(!window.Woning)option('Tuya / Smart Life','Voor een ondersteund toestel met apparaat-ID en lokale sleutel.',()=>device('tuya'));
  option('HomeWizard P1','Schakel de lokale API in, zoek je meter en test de meting.',()=>{
   if(!window.openOwnSetup37){msg.textContent='Woning nog niet geladen. Probeer opnieuw.';return}
   navigate(()=>window.openOwnSetup37('meterIp'))
  });
 }
 body.append(make('h3',apple()?'Via je eigen Home Assistant':'Andere toestellen'));
 option('Home Assistant',apple()?'Koppel eerst je apparaten in Home Assistant. Verbind de webapp via je eigen HTTPS-adres.':'Koppel daar eerst je camera’s, thermostaten of andere apparaten. Kies ze daarna bij Koppelingen.',ha);
 if(apple()){
  const show=target=>navigate(()=>document.querySelector('#tabs [data-go="'+target+'"]').click());
  option('Lampen en verwarming','Bekijk en bedien je gekoppelde apparaten.',()=>show('devices'));
  option('P1-meter','Kies de meetgegevens uit Home Assistant.',()=>show('energy'));
 }
 option('Lokale domotica','Qbus, Niko Home Control en IPBuilding via Home Assistant.',local40);
 option('IP & domotica','Bewaar een serveradres of verbind een apparaat met een beschikbare bron.',list)
}
function list(){
 base('list','Mijn apparaten');
 if(!local())body.append(directButton37());
 const choices=make('div',null,'c32row');
 choices.append(button('+ Server of NAS',()=>edit(-1,'server'),'c32primary'));
 choices.append(button('+ Camera met IP',()=>edit(-1,'camera'),'c32primary'),button('+ Domotica',local40),button('+ Tv of audio',()=>edit(-1,'tv')),button('Bluetooth',audio),button('Persoonsmelding',away),button('Cameraschema’s',schedule41));
 body.append(choices);
 if(local())body.append(button('Zoek tv’s en speakers via Cast',()=>navigate(()=>local().cast())));
 else body.append(button('Home Assistant openen',ha));
 const out=make('div');out.id='c32items';body.append(out);fill();if(local())timer=setInterval(fill,8000)
}
function fill(){
 const out=by('c32items');if(!out)return;
 const all=read(),now=scope(),rows=signals();
 const mark=JSON.stringify([now,all,all.map(x=>{const r=rows.find(r=>r.id===x.id);return [r?.state,r?.unit,r?.name,r?.kind,allowed(x.id)]})]);
 if(out._signature===mark)return;
 out._signature=mark;out.replaceChildren();
 if(!all.length)out.append(make('p',now?'Geef je apparaat een naam en kies een bron. Je bewaart de keuze alleen op dit toestel.':'Koppel Home Assistant voor actuele bronnen. Je kunt alvast lokale adressen bewaren.'));
 if(now&&!local()&&localStorageSafe())out.append(button('Adressen uit de voorbereiding bekijken',()=>drafts()));
 for(const [i,x] of all.entries()){
  const row=rows.find(r=>r.id===x.id&&compatible(x.kind,r));
  const server=x.kind==='server';
  const ok=!!row&&!!now&&allowed(x.id)&&!['unknown','unavailable',undefined,null,''].includes(row.state);
  const card=make('article',null,'c32card');
  card.append(make('h3',x.name),make('p',server?profiles[x.profile]+' · '+serverURL(x.ip,x.port,x.protocol):[kinds[x.kind][0],x.ip&&x.ip+(x.port?':'+x.port:'')].filter(Boolean).join(' · ')));
  const state=server&&!x.id?'Adres bewaard · geen statusbron':!x.id?'Alleen lokaal bewaard · kies een bron':!row?'Geen actuele bron':!allowed(x.id)?'Kies dit apparaat eerst bij Koppelingen':row.name+' · '+((tr[row.state]||row.state||'')+' '+(row.unit||'')).trim();
  card.append(make('p',state,ok?'c32active':''));
  const line=make('div',null,'c32row');
  async function act(cmd,b){
   if(!ok||scope()!==now||!allowed(x.id)){msg.textContent=fb;return}
   b.disabled=true;
   try{
    if(local())navigate(()=>local().show(x.id,x.kind));
    else if(x.kind==='camera'){box.close();by('tool31')?.close();await window.huisToolCamera(x.id,now)}
    else if(x.kind==='tv')await window.huisToolAudio(x.id,cmd,now);
    else await window.huisToolSwitch(x.id,cmd==='on',now);
    if(box.open)msg.textContent='Opdracht verstuurd. De bron bepaalt de getoonde stand.'
   }catch{if(!box.open)list();msg.textContent='Actie niet bevestigd. Controleer de bron in Home Assistant.'}
   finally{b.disabled=false}
  }
  function action(label,cmd){const b=button(label,()=>act(cmd,b),'c32primary');line.append(b)}
  if(server){
   serverActions(line,x,()=>box.open&&view==='list'&&line.isConnected&&now===scope()&&JSON.stringify(all)===JSON.stringify(read()));
  }else if(ok){
   if(x.kind==='camera')action('Bekijk camera','watch');
   else if(local())action(x.kind==='tv'?'Cast openen':'Bediening openen','show');
   else if(x.kind==='tv'){action('Afspelen','media_play');action('Pauzeren','media_pause')}
   else if(['light','switch'].includes(row.kind)&&['on','off'].includes(row.state))action(row.state==='on'?'Uitzetten':'Aanzetten',row.state==='on'?'off':'on')
  }
  line.append(button('Wijzigen',()=>{if(now===scope()&&JSON.stringify(all)===JSON.stringify(read()))edit(i,x.kind);else list()}));
  card.append(line);out.append(card)
 }
}
function localStorageSafe(){try{return JSON.parse(localStorage.getItem((apple()?'mh.ios.home.v1.':'portalpc.')+'links32.setup')||'[]').length>0}catch{return false}}
function drafts(){
 const k=(apple()?'mh.ios.home.v1.':'portalpc.')+'links32.setup';
 try{
  const c=JSON.parse(localStorage.getItem(k)||'[]').filter(x=>x&&Object.hasOwn(kinds,x.kind)&&(!x.ip||privateIP(x.ip))&&typeof x.name==='string'&&!x.id&&validServer(x));
  if(!c.length||!scope()||!confirm('Deze lokale adressen naar je huidige woning verplaatsen? Controleer of ze daarbij horen.\n'+c.map(x=>x.name).join(', ')))return;
  const a=read().concat(c);if(a.length>60||!persist(a))throw Error();localStorage.removeItem(k);list()
 }catch{msg.textContent='De adressen konden niet worden verplaatst.'}
}
function edit(index,type){
 const all=read(),prev=all[index]||{};
 base('edit',index<0?'Apparaat toevoegen':'Apparaat wijzigen');
 const kind=select(Object.entries(kinds).map(([k,v])=>[k,v[0]]),type),name=input(prev.name,'Bijvoorbeeld Tuin',52);
 kind.id='c32kind';name.id='c32name';
 const ip=input(prev.ip,'Lokaal IPv4-adres',512),port=input(prev.port,'Standaard',512);
 ip.id='c32ip';port.id='c32port';port.inputMode='numeric';
 const ipline=field('IP-adres',ip),portline=field('Poort',port);
 const pair=make('div',null,'c32pair');pair.append(ipline,portline);
 const mode=select([['onvif','ONVIF'],['rtsp','RTSP via Generic Camera']],prev.mode),modeLine=field('Videoprotocol',mode);
 const path=input(prev.path,'/pad uit je camerahandleiding',512),pathLine=field('Streampad',path);
 const profile=select(Object.entries(profiles),prev.profile),protocol=select([['https','HTTPS'],['http','HTTP']],prev.protocol);
 profile.id='c33profile';protocol.id='c33protocol';
 const serverOptions=make('div',null,'c32pair');serverOptions.append(field('Soort server',profile),field('Protocol',protocol));
 const hint=make('p'),prep=make('div',null,'c32card'),src=select([],''),srcLabel=field('Bron uit je woning',src);
 src.id='c32src';
 const instruction=make('p'),hand=make('div',null,'c32row');
 const installer=make('div',null,'c32card');
 const outcome=make('p');outcome.setAttribute('role','status');
 const install=button('Verbinden via IP',startPair,'c32primary');install.id='c32pair';
 let busy=false;
 function pairView(){
  const k=kind.value,number=k==='niko'?'8000':'30200';
  installer.replaceChildren();outcome.textContent='';installer.hidden=!['niko','ipb'].includes(k);
  if(installer.hidden)return;
  const admin=typeof window.huisPairIP32==='function'&&session;
  installer.append(make('p',!admin?(local()?'Voor het toevoegen van een controller open je Mijn tools op de beheer-pc.':'Verbind Home Assistant met een beheeraccount en open dit formulier opnieuw.'):'Laat Home Assistant verbinding maken met '+kinds[k][0]+' op poort '+number+'.'+(k==='ipb'?' De IPBuilding-integratie moet al geïnstalleerd zijn.':'')));
  if(admin)installer.append(install,outcome)
 }
 function startPair(){
  if(busy)return;
  const k=kind.value,addr=ip.value.trim(),p=port.value.trim(),home=session,n=k==='niko'?'8000':'30200';
  if(!['niko','ipb'].includes(k)||!privateIP(addr)||p&&p!==n){outcome.textContent='Vul een lokaal IP-adres in. Gebruik poort '+n+' of laat de poort leeg.';return}
  if(!home||scope()!==home){outcome.textContent=fb;return}
  const confirmPair=button('Toevoegen in Home Assistant',async()=>{
   if(busy||scope()!==home||ip.value.trim()!==addr||port.value.trim()!==p||kind.value!==k||!confirmPair.isConnected){pairView();return}
   busy=true;install.disabled=true;kind.disabled=ip.disabled=port.disabled=true;
   outcome.textContent='Controller verbinden…';
   let status='failed';
   try{status=await window.huisPairIP32(k,addr,home)}catch{}
   finally{busy=false;install.disabled=kind.disabled=ip.disabled=port.disabled=false}
   if(!outcome.isConnected)return;
   if(scope()!==home){outcome.textContent=fb;return}
   const success=['created','exists'].includes(status);
   install.hidden=success;
   outcome.textContent=({created:'Toegevoegd in Home Assistant.',exists:'Deze controller is al toegevoegd.',manual:'Open Home Assistant en controleer de integratie en je beheerdersrechten.'})[status]||'Verbinding niet bevestigd. Controleer het type, adres en de rechten in Home Assistant.';
   if(success){
    if(!name.value.trim())name.value=kinds[k][0];
    outcome.textContent+=local()?' Synchroniseer Home Assistant bij Licht & stekkers en kies daarna je apparaat.':' Selecteer de apparaten bij Koppelingen en kies daarna een bron. Bewaar dit adres om het hier terug te vinden.';
    install.hidden=true
   }
  },'c32primary');
  install.hidden=true;
  outcome.replaceChildren(make('span',kinds[k][0]+' op '+addr+':'+n+' als nieuwe integratie toevoegen? '),confirmPair,button('Annuleren',()=>{install.hidden=false;outcome.replaceChildren()}))
 }
 let sourceRevision=0,sourcePending=false;
 const refresh=async()=>{
  if(session!==scope()){msg.textContent='Je woning is veranderd. Open Mijn apparaten opnieuw.';return}
  const k=kind.value,revision=++sourceRevision;
  const choice=src.options.length?src.value:(prev.kind===k?prev.id||'':'');
  sourcePending=src.disabled=!!local()&&k==='tv';
  msg.textContent='';
  if(sourcePending){
   msg.textContent='Cast-apparaten ophalen…';
   let failed=false;
   try{await local().find()}catch{failed=true}
   if(revision!==sourceRevision||!body.contains(src)||!box.open||kind.value!==k)return;
   sourcePending=src.disabled=false;
   if(session!==scope()){msg.textContent='Je woning is veranderd. Open Mijn apparaten opnieuw.';return}
   msg.textContent=failed?'Geen Cast-verbinding. Probeer opnieuw.':'';
  }
  const rows=signals().filter(r=>compatible(k,r)&&allowed(r.id));
  src.replaceChildren(new Option(k==='server'?'Geen statusbron':'Later koppelen',''));
  for(const r of rows)src.add(new Option(r.name+(r.state?' · '+(tr[r.state]||r.state):''),r.id));
  if(choice&&!rows.some(r=>r.id===choice))src.add(new Option('Gekozen bron · geen verbinding',choice));
  src.value=choice;
  instruction.textContent=k==='server'?(rows.length?'Optioneel. Kies een bestaande Home Assistant-sensor voor bijvoorbeeld opslag of temperatuur. De meting wordt alleen getoond.':'Geen geschikte sensor beschikbaar. Je kunt het adres ook zonder meting bewaren.'):local()?(k==='tv'?'Kies een Cast-apparaat dat op je thuisnetwerk is gevonden.':'Gebruik een gekoppelde camera of een licht of schakelaar dat je pc via Home Assistant heeft ingelezen.'):'Kies eerst je apparaat in Koppelingen. Voor een camera kies je Camera’s → Camera toevoegen. Sensoren worden alleen uitgelezen.';
 };
 function details(){
  prep.replaceChildren();const cam=kind.value==='camera',rtsp=cam&&mode.value==='rtsp';
  modeLine.hidden=!cam;pathLine.hidden=!rtsp;
  const address=ip.value.trim(),p=port.value.trim(),part=path.value.trim();
  if(kind.value==='server'){
   const url=serverURL(address,p,protocol.value);
   prep.hidden=false;
   prep.append(make('p',url?'Beheeradres · '+url:'Vul een lokaal IPv4-adres in. Laat de poort leeg of gebruik een getal van 1 tot 65535.'));
   if(protocol.value==='http')prep.append(make('p','Bij HTTP is de verbinding niet versleuteld.'));
   return !!url
  }
  if(!address&&cam&&!p&&(!rtsp||!part)){
   prep.hidden=false;
   prep.append(make('p','Camera al gekoppeld? Kies de camera bij Bron uit je woning en laat het adres, de poort en het streampad leeg. Het videoprotocol geldt alleen voor een IP-adres.'));
   return true
  }
  if(!address&&!cam){prep.hidden=true;return true}
  prep.hidden=false;
  if(!privateIP(address)||p&&!/^[1-9][0-9]{0,4}$/.test(p)||Number(p)>65535||rtsp&&(!/^\/[a-zA-Z0-9_./-]{0,114}$/.test(part)||part.includes('..')||part.includes('//'))){
   prep.append(make('p','Gebruik een lokaal IPv4-adres zonder login of URL. Vul een poort van 1 tot 65535 apart in.'+(rtsp?' Geef het streampad op vanaf de eerste /, zonder codes of parameters.':'')));return false
  }
  const endpoint=(rtsp?'rtsp://':'')+address+(p?':'+p:rtsp?':554':'')+(rtsp?part:'');
  const code=input(endpoint,'',200);code.readOnly=true;
  const copy=button('Kopiëren',async()=>{try{await navigator.clipboard.writeText(endpoint);msg.textContent='Gekopieerd voor Home Assistant.'}catch{code.focus();code.select();msg.textContent='Selecteer Kopiëren op je toestel.'}});
  prep.append(field(rtsp?'Streambron voor Generic Camera':cam?'Host en poort voor ONVIF':'Lokaal adres van je apparaat',code),copy);
  return true
 }
 function change(){
  const k=kind.value;
  hint.textContent=kinds[k][1];msg.textContent='';
  serverOptions.hidden=k!=='server';
  name.placeholder=k==='server'?'Bijvoorbeeld Mijn thuisserver':'Bijvoorbeeld Tuin';
  pair.hidden=k==='bt';port.placeholder=k==='ipb'?'30200':'Standaard';
  if(k!=='camera'){mode.value='onvif';path.value=''}
  if(k==='bt'){ip.value='';port.value=''}
  src.value='';install.hidden=false;pairView();details();refresh()
 }
 kind.onchange=change;mode.onchange=details;ip.oninput=port.oninput=path.oninput=()=>{install.hidden=false;pairView();details()};
 protocol.onchange=details;
 const save=button('Bewaren',()=>{
  if(busy)return;
  if(sourcePending){msg.textContent='Wacht tot de bronnen opgehaald zijn.';return}
  if(scope()!==session||JSON.stringify(all)!==JSON.stringify(read())){msg.textContent='De koppeling is veranderd. Open dit formulier opnieuw.';return}
  if(!details()||port.value.trim()&&!ip.value.trim()){msg.textContent=kind.value==='server'?'Controleer het lokale IPv4-adres en de poort.':'Controleer adres, poort en eventueel streampad.';ip.focus();return}
  const id=src.value,k=kind.value,alias=name.value.trim()||(id&&id!==prev.id?src.selectedOptions[0].textContent.split(' · ')[0]:'');
  if(!alias||/(@|:\/\/|[\u0000-\u001f])/.test(alias)){msg.textContent='Geef een korte naam zonder login of webadres.';name.focus();return}
  if(!ip.value.trim()&&!id){msg.textContent='Vul een lokaal adres in of kies een bron uit je woning.';return}
  const sourceOnlyCamera=k==='camera'&&!ip.value.trim();
  if(id&&(sourceOnlyCamera||id!==prev.id||k!==prev.kind)&&!signals().some(r=>r.id===id&&compatible(k,r)&&allowed(id))){
   msg.textContent=sourceOnlyCamera?'De camerabron is niet beschikbaar. Vernieuw de bronnen of kies een andere camera.':fb;return
  }
  const row={kind:k,name:alias.slice(0,52),ip:ip.value.trim(),port:port.value.trim(),id,mode:mode.value,path:k==='camera'&&mode.value==='rtsp'?path.value.trim():''};
  if(k==='server'){
   row.profile=profile.value;row.protocol=protocol.value;
   if(!validServer(row)){msg.textContent='Controleer je servergegevens.';return}
  }
  const next=all.slice();
  if(index<0)next.push(row);else next[index]=row;
  if(next.length>60||!persist(next)){msg.textContent='Opslaan lukt niet. Controleer de lokale opslag en het maximum van 60 apparaten.';return}
  list();msg.textContent=k==='server'?'Server op dit toestel bewaard. Open de beheerpagina op je thuisnetwerk.':id?'Bewaard op dit toestel. Gebruik de gekozen bron voor bediening.':'Adres op dit toestel bewaard. Kies na het koppelen een bron via Wijzigen.'
 },'c32primary');save.id='c32save';
 const actions=make('div',null,'c32row');actions.append(save,button('Terug',list));
 if(index>=0)actions.append(button('Verwijderen',()=>{if(scope()!==session||JSON.stringify(all)!==JSON.stringify(read()))return list();if(!confirm('Alleen deze vermelding van dit toestel verwijderen?'))return;const next=all.slice();next.splice(index,1);if(persist(next))list();else msg.textContent='Verwijderen mislukt.'}));
 hand.append(button('Bronnen vernieuwen',refresh));if(!local()||type!=='tv')hand.append(button(local()?'Koppelingen openen':'Naar Home Assistant',ha));
 body.append(field('Type',kind),field('Naam',name),pair,installer,modeLine,pathLine,serverOptions,prep,hint,srcLabel,instruction,hand,actions);
 change()
}
window.addEventListener('huis:servers33',()=>{if(!box?.open)list()});
window.addEventListener('huis:server-add33',()=>{if(!box?.open)edit(-1,'server')});
window.renderConnections32=area=>{
 const line=make('div',null,'c32launch');
 if(!local())line.append(directButton37());
 line.append(button('Lokale domotica',local40,'l40launch'),button('IP & domotica',list),button('Tv & audio',()=>edit(-1,'tv')),button('Muziek & Bluetooth',audio),button('Persoonsmelding',away),button('Cameraschema’s',schedule41));
 area.querySelector('.tSearch').after(line)
};
window.cameraAddress32=anchor=>{
 if(!anchor||anchor.parentElement?.querySelector('.c32add'))return;
 const b=button('+ IP-camera',()=>edit(-1,'camera'),'c32add');
 if(anchor.id==='camPanel')anchor.prepend(b);else anchor.after(b)
};
function hook(){window.cameraAddress32(by('haCameraAdd')||by('cameraAdd'))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
window.addEventListener('load',hook);
})();

;/* winter-75 */
(()=>{
function winter75(panel) {
  if (!winter75.attach) {
    const key='mh3d.kerst.1', root=document.documentElement;
    const choice=s=>s==='on'||s==='off'?s:'auto';
    let mode='auto', timer, volatile=false;
    try { mode=choice(localStorage.getItem(key)) } catch {}

    // A single, static illustration, clipped to the house. No canvas or animation loop.
    function decorate(){
      const box=document.getElementById('photoStage') || document.getElementById('hero') || document.getElementById('scene');
      if(!box || box.querySelector('.garland75'))return;
      const sprigs=[[0,1,16],[22,9,24],[48,13,16],[70,16,6],[91,16,-3],[112,13,-13],[134,10,-10],[162,8,7],[181,13,15],[207,14,9],[228,12,-16]];
      const branch=sprigs.map(([x,y,a],i)=>'<use href="#sprig75" transform="translate('+x+' '+y+') rotate('+a+') scale('+(i%3===0?1.1:.91)+')" />').join('');
      const lamps=[[8,8],[40,19],[70,24],[99,20],[128,12],[162,13],[193,20],[222,20]];
      const lights=lamps.map(([x,y])=>'<use href="#lamp75" x="'+x+'" y="'+y+'"/>').join('');
      box.insertAdjacentHTML('beforeend',`<svg class="garland75" aria-hidden="true" focusable="false" viewBox="0 0 480 80" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="warm75"><stop stop-color="#fff5c3"/><stop offset=".24" stop-color="#ffce71" stop-opacity=".85"/><stop offset="1" stop-color="#ffad43" stop-opacity="0"/></radialGradient>
          <radialGradient id="berry75" cx=".28" cy=".2" r=".83"><stop stop-color="#ffaca7"/><stop offset=".45" stop-color="#d94344"/><stop offset="1" stop-color="#841a2e"/></radialGradient>
          <linearGradient id="brass75" x2="0.85" y2="0.6"><stop stop-color="#ffedac"/><stop offset=".52" stop-color="#f8c572"/><stop offset="1" stop-color="#b0772e"/></linearGradient>
          <g id="sprig75" fill="none" stroke-linecap="round">
            <path d="M-17 1 11 0 25 4M-12 0 9 10M-2 0 16-9" stroke="#15463d" stroke-width="4"/>
            <path d="M-15 0 -6 9M-10 0 2 11M-5 1 10 12M-2 1 17 10M6 2 22 8M9 0 28 3M5 0 22-4M2 0 17-11M-5 0 10-12M-11 0 2-10M-14 0-5-8" stroke="#27775a" stroke-width="2.8"/>
            <path d="M-7 0 3 6M-1 0 13 6M9 1 22 3M2-1 13-6M-8 0 4-6M-12 1-3 6" stroke="#7ab892" stroke-width="1.3"/>
          </g>
          <g id="lamp75"><circle r="14" fill="url(#warm75)"/><circle r="3.3" fill="#fff5be"/><circle r="1.8" fill="#fff"/></g>
          <g id="bough75">
            <path d="M-2-2Q60 28 129 9Q151 0 181 7T240 9" stroke="#0a3932" stroke-width="18" fill="none"/>
            ${branch}
            <path d="M-5 3Q64 37 128 12Q161 5 192 20Q217 27 244 13" fill="none" stroke="#e9b86c" stroke-width="1.4"/>
            <g fill="url(#berry75)"><circle cx="53" cy="12" r="5"/><circle cx="62" cy="14" r="5"/><circle cx="56" cy="20" r="4.6"/><circle cx="149" cy="10" r="5"/><circle cx="156" cy="16" r="4.5"/></g>
            <path d="M107 19v13M204 20v16" stroke="#fff1a7" stroke-width="1.5"/>
            <path d="M104 31h6v4h-6zM201 36h6v4h-6z" fill="#ffd288"/>
            <circle cx="107" cy="40" r="7" fill="url(#berry75)"/>
            <circle cx="204" cy="43" r="5" fill="url(#brass75)"/>
            ${lights}
          </g>
        </defs>
        <use href="#bough75"/><use href="#bough75" transform="translate(480 0) scale(-1 1)"/>
        <path d="M240 16v21" stroke="#ffe0a6" stroke-width="1.8"/>
        <circle cx="240" cy="51" r="30" fill="url(#warm75)"/>
        <path d="M240 32 246 45 260 48 249 57 252 71 240 64 228 71 231 57 220 48 234 45Z" fill="url(#brass75)" stroke="#ffe9ad" stroke-width="1.5"/>
        <path d="M240 32 240 53 234 45ZM260 48 240 53 246 45ZM252 71 240 53 249 57ZM228 71 240 53 240 64ZM220 48 240 53 231 57Z" fill="#fff1be"/>
      </svg>`);
    }

    function paint(){
      const d=new Date(), month=d.getMonth();
      const active=mode==='on'||(mode==='auto'&&(month===11||(month===0&&d.getDate()<=6)));
      root.classList.toggle('kerst75',active);
      if(active)decorate();
      const select=document.getElementById('kerstKeuze75');
      if(select){
        select.value=mode;
        select.closest('.season75').querySelector('small').textContent=
          (mode==='auto'?'1 december t/m 6 januari':'Op dit toestel')+' · '+(active?'Nu aan':'Nu uit')+(volatile?' · Alleen deze sessie':'');
      }
      clearTimeout(timer);
      if(mode==='auto')timer=setTimeout(paint,new Date(d.getFullYear(),month,d.getDate()+1,0,0,1)-d);
    }
    winter75.attach=target=>{
      if(target&&!target.querySelector('.season75')){
        const label=document.createElement('label');
        label.className='season75';
        label.innerHTML='<span><strong>Kerstthema</strong><small role="status"></small></span><select id="kerstKeuze75" aria-label="Kerstthema op dit toestel" autocomplete="off"><option value="auto">Automatisch</option><option value="on">Aan</option><option value="off">Uit</option></select>';
        const select=label.querySelector('select');
        select.addEventListener('change',()=>{
          mode=choice(select.value);
          try{localStorage.setItem(key,mode);volatile=false}catch{volatile=true}
          paint();
        });
        const before=target.querySelector(':scope > .portal-contact, :scope > #preferences, :scope > #setupWeather');
        if(before?.id==='preferences')before.after(label);
        else if(before)before.before(label);
        else target.append(label);
      }
      paint();
    };
    window.addEventListener('storage',e=>{if(e.key===key||e.key===null){mode=choice(e.newValue);paint()}});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)paint()});
    window.addEventListener('pageshow',paint);
  }
  winter75.attach(panel);
}
(() => {
  const start = () => winter75(document.getElementById('profileFields') || document.getElementById('settings'));
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();
})();

;
// Plattegronden en foto's worden uitsluitend in dit venster verwerkt.
;(() => {
  'use strict';
  const prefix='data:image/jpeg;base64,';
  const invalid=()=>new Error('Onleesbare foto. Kies een geldig JPEG-, PNG- of WebP-bestand.');
  const loadImage=src=>new Promise((resolve,reject)=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>reject(invalid());
    image.src=src;
  });
  function paint(image,w,h){
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const ctx=c.getContext('2d',{alpha:false});
    if(!ctx)throw new Error('Afbeeldingen verwerken lukt niet op dit toestel.');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
    ctx.imageSmoothingQuality='high';
    ctx.drawImage(image,0,0,w,h);
    return ctx;
  }
  async function read(file){
    if(!(file instanceof Blob)||!file.size)throw invalid();
    if(file.size>12*1024*1024)throw new Error('Kies een foto van maximaal 12 MB.');
    const header=new Uint8Array(await file.slice(0,12).arrayBuffer());
    const matches=(bytes,start=0)=>bytes.every((b,i)=>header[start+i]===b);
    const mime=matches([255,216,255])?'image/jpeg':
      matches([137,80,78,71,13,10,26,10])?'image/png':
      matches([82,73,70,70])&&matches([87,69,66,80],8)?'image/webp':'';
    const declared=file.type==='image/jpg'?'image/jpeg':file.type;
    if(!mime||(declared&&declared!==mime))throw invalid();
    const blob=file.slice(0,file.size,mime);
    let image,url;
    try{
      if(typeof createImageBitmap==='function')image=await createImageBitmap(blob);
      else {
        url=URL.createObjectURL(blob);
        image=await loadImage(url);
      }
    }catch{throw invalid()}
    finally{if(url)URL.revokeObjectURL(url)}
    try{
      const {width:w,height:h}=image;
      if(!w||!h)throw invalid();
      const scale=Math.min(1,1200/Math.max(w,h));
      const ctx=paint(image,Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
      // Nieuwe afbeelding van pixels, zonder de oorspronkelijke EXIF- of locatievelden.
      const jpeg=ctx.canvas.toDataURL('image/jpeg',.84);
      if(!jpeg.startsWith(prefix))throw invalid();
      return jpeg;
    }finally{image.close?.()}
  }

  // 4 pixels per decimeter in het model. Ook witte marges behouden hun positie.
  const W=480,H=360,N=W*H;
  function ink(rgba){
    const gray=new Uint8Array(N);
    let threshold=160;
    for(let i=0,j=0;i<N;i++,j+=4)
      gray[i]=(77*rgba[j]+150*rgba[j+1]+29*rgba[j+2])>>8;
    // Iteratieve scheiding van donkere lijnen en licht papier.
    for(let pass=0;pass<5;pass++){
      let dark=0,light=0,count=0;
      for(let i=0;i<N;i++){
        if(gray[i]<threshold){dark+=gray[i];count++}
        else light+=gray[i];
      }
      if(!count||count===N||light/(N-count)-dark/count<40)return null;
      threshold=(dark/count+light/(N-count))/2;
    }
    for(let i=0;i<N;i++)gray[i]=gray[i]<threshold?1:0;
    return gray;
  }
  function walls(mask){
    const result=new Uint8Array(N);
    // Zoek lange rechte strepen. Een kleine afwijking of een onderbroken pixel mag.
    function scan(lines,size,step,stride){
      for(let y=0;y<lines;y++){
        const start=y*stride;
        let begin=-1,last=-1,previous=-1;
        for(let x=0;x<=size;x++){
          const i=start+x*step;
          if(x<size && (mask[i] || (y>0&&mask[i-stride]) || (y<lines-1&&mask[i+stride]))){
            if(begin===-1)begin=x;
            last=x;
          }else if(begin!==-1 && (x===size||x-last>1)){
            if(last-begin+1>=14){
              // Verbind korte deur- of raamopeningen tussen twee muursegmenten.
              if(previous>=0 && begin-previous<=44)begin=previous+1;
              for(let k=begin;k<=last;k++)result[start+k*step]=1;
              previous=last;
            }
            begin=-1;
          }
        }
      }
    }
    scan(H,W,1,W);scan(W,H,W,1);
    return result;
  }
  function rooms(blocked){
    const queue=new Int32Array(N),found=[];
    for(let i=0;i<N;i++){
      if(blocked[i])continue;
      let left=W,right=0,top=H,bottom=0,n=0;
      const add=j=>{if(!blocked[j]){blocked[j]=1;queue[n++]=j}};
      add(i);
      for(let k=0;k<n;k++){
        const p=queue[k],x=p%W,y=(p/W)|0;
        left=Math.min(x,left);right=Math.max(x,right);
        top=Math.min(y,top);bottom=Math.max(y,bottom);
        if(x>0)add(p-1);if(x<W-1)add(p+1);
        if(y>0)add(p-W);if(y<H-1)add(p+W);
      }
      // De buitenruimte raakt een rand van de foto. Negeer ook grillige restvormen.
      if(!left||!top||right===W-1||bottom===H-1||n<.76*(right-left+1)*(bottom-top+1))continue;
      const x=Math.round(left/4),y=Math.round(top/4);
      const w=Math.round((right+1)/4)-x,h=Math.round((bottom+1)/4)-y;
      if(w>=6&&h>=6)found.push({x,y,w,h});
    }
    const selected=[];
    for(const a of found.sort((a,b)=>b.w*b.h-a.w*a.h)){
      if(!selected.some(b=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y))
        selected.push(a);
      if(selected.length===16)break;
    }
    return selected.sort((a,b)=>a.y-b.y||a.x-b.x).map(({x,y,w,h})=>({x:x/10,y:y/10,w:w/10,h:h/10}));
  }
  async function detect(jpeg){
    if(typeof jpeg!=='string'||jpeg.length>17*1024*1024||!jpeg.startsWith(prefix+'/9j/'))throw invalid();
    const image=await loadImage(jpeg);
    const mask=ink(paint(image,W,H).getImageData(0,0,W,H).data);
    return mask?rooms(walls(mask)):[];
  }
  window.housePhoto55=Object.freeze({read,detect});
})();

;
;(()=>{
'use strict';
// Local model viewer. All measurements use metres; depth increases towards the street.
const live55=new WeakMap(),angles55=new WeakMap(),retry55=new WeakSet();
window.houseView55=async function(container,model,select){
 live55.get(container)?.();
 const cleaners=[],resources=new Set();
 let closed=false,failed=false,frame=0,renderer,controls;
 const own=obj=>{resources.add(obj);return obj};
 const listen=(el,key,fn,opts)=>{el.addEventListener(key,fn,opts);cleaners.push(()=>el.removeEventListener(key,fn,opts))};
 const make=(parent,tag,style,text)=>{
  const el=document.createElement(tag);el.style.cssText=style;
  if(text!==undefined)el.textContent=text;
  parent.append(el);return el
 };
 const view=make(container,'div','width:100%;height:100%;min-height:inherit;position:relative;overflow:hidden;isolation:isolate;color:#e3fcff;background:radial-gradient(ellipse at 48% 32%,#244657 0%,#142f42 48%,#091d2e 92%);font:500 14px/1.3 system-ui,sans-serif;');
 view.setAttribute('role','group');view.setAttribute('aria-label','Interactief huis');
 const release=()=>{
  cancelAnimationFrame(frame);frame=0;
  while(cleaners.length)cleaners.pop()();
  controls?.dispose();controls=null;
  resources.forEach(v=>v.dispose());resources.clear();
  if(renderer){renderer.dispose();if(!renderer.getContext().isContextLost())renderer.forceContextLoss();renderer=null}
  view.replaceChildren()
 };
 const cleanup=()=>{
  if(closed)return;
  closed=true;release();view.remove();
  if(live55.get(container)===cleanup)live55.delete(container)
 };
 live55.set(container,cleanup);
 const floors=model.floors||[],selected=floors.find(f=>f.id===model.floorId)||floors[0];
 const all=!!model.whole,levels=(all?floors:[selected]).filter(Boolean);
 const rooms=levels.flatMap(f=>f.rooms);
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 const shortPhoto=url=>typeof url==='string'&&/^data:image\/jpeg;base64,/i.test(url);
 const labelStyle='box-sizing:border-box;position:absolute;display:flex;align-items:center;justify-content:center;transform:translate(-50%,-50%);padding:3px 9px;border-radius:10px;overflow:hidden;height:29px;min-height:0;min-width:0;max-width:145px;font:650 13px/1.2 system-ui,sans-serif;letter-spacing:normal;text-transform:none;text-align:center;white-space:nowrap;box-shadow:0 3px 8px #0116274a;cursor:pointer;pointer-events:auto;';
 function button(parent,name,style,fn){
  const b=make(parent,'button',labelStyle+style);b.type='button';b.title=name;
  b.setAttribute('aria-label',name);listen(b,'click',fn);return b
 }
 function choice(r,p,f){
  if(!closed)select(r.id,p?.id??null,f.id)
 }
 const palette=active=>active?'background:#8ff6df;color:#07322f;border:1px solid #d6fff5;':'background:#0b283ef5;color:#f2fbff;border:1px solid #88a6b8;';
 const [xmin,xmax,zmin,zmax]=rooms.length?
  [Math.min(...rooms.map(r=>+r.x)),Math.max(...rooms.map(r=>+r.x+ +r.w)),Math.min(...rooms.map(r=>+r.y)),Math.max(...rooms.map(r=>+r.y+ +r.h))]:[0,12,0,9];
 const spanX=Math.max(1,xmax-xmin),spanZ=Math.max(1,zmax-zmin);
 function plan(){
  if(closed||failed)return;
  failed=true;retry55.add(container);release();
  const sc=make(view,'div','height:100%;min-height:inherit;box-sizing:border-box;overflow:auto;padding:14px;');
  make(sc,'div','font-size:13px;color:#cde7f2;margin-bottom:8px','Plattegrond · 3D is hier niet beschikbaar');
  const retry=make(sc,'button','color:#092833;background:#97f4d3;border:0;border-radius:10px;padding:10px 14px;min-height:44px;font:600 14px system-ui;cursor:pointer;margin-bottom:12px','3D opnieuw openen');
  retry.type='button';
  listen(retry,'click',()=>{if(!closed)model.retry()});
  for(const f of levels){
   make(sc,'strong','display:block;color:#9bebd9;margin-bottom:7px',f.name);
   const map=make(sc,'div','width:100%;max-width:700px;aspect-ratio:'+spanX+'/'+spanZ+';position:relative;background:#10293d;border-radius:8px;margin:0 auto 15px;');
   for(const r of f.rooms){
    const b=button(map,r.name,palette(r.id===model.roomId)+'transform:none;max-width:none;white-space:normal;overflow-wrap:anywhere;left:'+100*(r.x-xmin)/spanX+'%;top:'+100*(r.y-zmin)/spanZ+'%;width:'+100*r.w/spanX+'%;height:'+100*r.h/spanZ+'%;',()=>choice(r,null,f));
    b.textContent=r.name;
    if(all)continue;
    for(const p of r.points){
     const x=100*(+r.x+r.w*p.x-xmin)/spanX,y=100*(+r.y+r.h*p.y-zmin)/spanZ;
     const dot=button(map,r.name+' · '+p.name,palette(p.id===model.pointId)+'padding:0;width:26px;height:26px;border-radius:50%;left:'+clamp(x,4,96)+'%;top:'+clamp(y,4,96)+'%;',()=>choice(r,p,f));
     dot.textContent=p.kind==='light'?'☼':'∶'
    }
   }
  }
 }
 if(!rooms.length){
  make(view,'div','position:absolute;inset:0;display:grid;place-items:center;padding:20px;text-align:center;','Voeg een kamer toe om je huis te bekijken.');
  return cleanup
 }
 try{
  const [T,{OrbitControls}]=await Promise.all([import('./vendor/three.module.js'),import('./vendor/OrbitControls.js')]);
  if(closed||!view.isConnected){cleanup();return cleanup}
  const canvas=make(view,'canvas','display:block;position:absolute;inset:0;width:100%;height:100%;max-width:none;touch-action:none;cursor:grab;');
  const retrying=retry55.has(container);
  const mobile=retrying||navigator.maxTouchPoints>0||/Android/i.test(navigator.userAgent);
  const context=canvas.getContext('webgl2',{alpha:true,antialias:!mobile,powerPreference:'low-power'});
  if(!context){plan();return cleanup}
  renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:!mobile});
  const budget=retrying?540000:mobile?950000:2000000;
  canvas.setAttribute('aria-label','Sleep om te draaien. Knijp of gebruik het muiswiel om te zoomen.');
  const scene=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.1,500);
  const overlay=make(view,'div','position:absolute;inset:0;pointer-events:none;overflow:hidden;');
  const markers=[],cuboid=own(new T.BoxGeometry()),cylinder=own(new T.CylinderGeometry(.5,.5,1,12));
  const palettes=new Map(),sets=new Map(),mat4=new T.Matrix4(),v=new T.Vector3(),axis=new T.Quaternion(),scales=new T.Vector3();
  const sun=new T.DirectionalLight(0xffefd9,1.95);
  sun.position.set(-5,12,7);scene.add(sun,new T.HemisphereLight(0xf1fbff,0xd1bbac,1.99));
  let lastFrame=0;
  function redraw(){
   if(!frame&&!closed&&!failed&&renderer)frame=requestAnimationFrame(time=>{
    frame=0;
    if(lastFrame && time-lastFrame<(retrying?45:mobile?31:15)){redraw();return}
    lastFrame=time;
    try{render()}catch{plan()}
   })
  }
  function mat(c){
   if(typeof c!=='string')return c;
   if(!palettes.has(c))palettes.set(c,own(new T.MeshLambertMaterial({color:c})));
   return palettes.get(c)
  }
  // Batch repeated architectural parts by material, including furniture and trim.
  function part(x,y,z,w,h,d,c,shape=cuboid){
   if(w<=0||h<=0||d<=0)return;
   const m=mat(c),key=m.id+'-'+shape.id;
   if(!sets.has(key))sets.set(key,{shape,m,items:[]});
   sets.get(key).items.push(mat4.compose(v.set(x,y,z),axis,scales.set(w,h,d)).clone())
  }
  function finish(){
   for(const {shape,m,items} of sets.values()){
    const mesh=own(new T.InstancedMesh(shape,m,items.length));
    items.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));
    scene.add(mesh)
   }
   sets.clear()
  }
  function photo(url,x,y,z,w,h){
   if(!shortPhoto(url))return;
   const map=own(new T.Texture());map.colorSpace=T.SRGBColorSpace;
   const picture=own(new T.MeshBasicMaterial({map,side:T.DoubleSide}));
   const panel=new T.Mesh(own(new T.PlaneGeometry(w,h)),picture);
   panel.position.set(x,y,z);panel.visible=false;scene.add(panel);
   const im=new Image();
   im.onload=()=>{
    if(closed||!renderer)return;
    const fit=(im.width/im.height)/(w/h);
    map.repeat.set(Math.min(1,1/fit),Math.min(1,fit));
    map.offset.set((1-map.repeat.x)/2,(1-map.repeat.y)/2);
    // Gebruik voor de muur een kleine kopie. De oorspronkelijke kamerfoto blijft bewaard.
    const size=retrying?288:mobile?512:1024;
    const scale=Math.min(1,size/Math.max(im.width,im.height));
    if(scale<1){
     const preview=document.createElement('canvas');
     preview.width=Math.max(1,Math.round(im.width*scale));
     preview.height=Math.max(1,Math.round(im.height*scale));
     const ctx=preview.getContext('2d');
     if(!ctx)return;
     ctx.drawImage(im,0,0,preview.width,preview.height);
     map.image=preview
    }else map.image=im;
    map.needsUpdate=true;panel.visible=true;redraw()
   };
   cleaners.push(()=>{im.onload=null;map.image=null});
   im.src=url
  }
  function flooring(tile){
   const el=document.createElement('canvas');el.width=el.height=192;
   const ctx=el.getContext('2d');ctx.fillStyle=tile?'#9ab1b9':'#bc9169';ctx.fillRect(0,0,192,192);
   const colors=tile?['#bed0d2','#cadae0']:['#e3bf94','#dfb88b','#eac89e','#e5c199'];
   const step=tile?48:16;
   for(let j=0;j<192/step;j++){
    const length=tile?48:96;
    for(let i=-1;i<192/length;i++){
     const x=i*length+(tile?0:(j%2)*48);
     ctx.fillStyle=colors[(j*3+i+4)%colors.length];
     ctx.fillRect(x,j*step,length-1,step-1);
     if(!tile){
      ctx.fillStyle='#ffefd631';
      for(let k=1;k<5;k++)ctx.fillRect(x+(j*k*7)%29,j*step+3*k,57,1)
     }
    }
   }
   const map=own(new T.CanvasTexture(el));map.colorSpace=T.SRGBColorSpace;
   map.wrapS=map.wrapT=T.RepeatWrapping;
   return map
  }
  const floorMaps=[flooring(false),flooring(true)];
  const floorMats=new Map();
  function surface(w,d,tile){
   const key=[w,d,tile].join('/');
   if(!floorMats.has(key)){
    const map=own(floorMaps[tile?1:0].clone());
    map.repeat.set(w/2.5,d/2.5);map.needsUpdate=true;
    floorMats.set(key,own(new T.MeshLambertMaterial({map})))
   }
   return floorMats.get(key)
  }

  const dark='#264459',oak='#986643',cream='#f4ecdf',ash='#a6bdc3',jade='#2c8a83',white='#eaf3f2',blue='#5688a1',green='#62d5b9',shade='#405865';
  function furniture(r,level){
   const x=+r.x,z=+r.y,w=+r.w,d=+r.h,tag=r.name.toLowerCase();
   if(Math.min(w,d)<1.55)return;
   const q=Math.min(1,w/3.15,d/3),a=x+.28*q,b=z+.26*q;
   const add=(left,back,y,l,t,h,c,kind)=>part(a+(left+l/2)*q,level+(y+h/2)*q,b+(back+t/2)*q,l*q,h*q,t*q,c,kind);
   const leg=(u,t)=>add(u,t,0,.07,.07,.68,dark);
   if(/slaap|kamer\s*\d|bed|logeerkamer/.test(tag)&&!/badkamer/.test(tag)){
    add(0,0,0,1.58,2.1,.29,oak);add(0,0,.28,1.58,.11,.5,shade);
    add(.03,.12,.29,1.52,1.96,.21,cream);add(.02,.85,.5,1.54,1.28,.075,blue);
    add(.02,1.78,.575,1.54,.12,.02,white);
    for(const i of [0,1])add(.12+i*.71,.19,.5,.61,.41,.13,white);
    add(1.69,.06,0,.45,.44,.47,oak)
   }else if(/keuken|kitchen/.test(tag)){
    const unit=w/q-.56;
    add(0,0,0,unit,.63,.79,jade);add(0,0,.79,unit,.65,.065,white);
    add(.16,.06,.86,.75,.49,.02,dark);
    for(const i of [0,1])for(const j of [0,1])add(.23+i*.34,.10+j*.22,.88,.17,.17,.014,ash,cylinder);
    add(unit-.97,.07,.86,.78,.49,.015,ash);
    add(unit-.91,.11,.875,.66,.41,.01,shade);
    if(d>2.65){add(.48,1.62,0,1.7,.67,.67,oak);add(.44,1.58,.67,1.78,.75,.07,cream)}
   }else if(/toilet|wc|bad|douche/.test(tag)){
    add(.1,.06,.02,.56,.27,.68,white);add(.12,.2,.04,.52,.57,.34,white,cylinder);add(.24,.35,.38,.28,.31,.03,ash,cylinder);
    add(1.25,0,.03,1.24,2.29,.43,white);add(1.35,.1,.46,1.04,2.09,.025,'#82cbd5')
   }else if(/bureau|werk|studeer|kantoor/.test(tag)){
    for(const i of [.07,1.66])for(const j of [.08,.66])leg(i,j);
    add(0,0,.68,1.8,.77,.09,oak);add(.49,.2,.77,.12,.14,.12,dark);
    add(.12,.16,.89,.92,.07,.49,dark);add(.16,.23,.93,.84,.025,.41,blue);
    add(.3,.48,.77,.7,.2,.04,shade);add(.64,1,.04,.12,.17,.34,dark);
    add(.43,.88,.38,.57,.52,.1,jade);add(.43,1.33,.48,.57,.09,.43,jade)
   }else if(/trap|inkom|gang|hal|zolder|kelder/.test(tag)){
    for(let i=0;i<8;i++)add(.1,.13+i*.26,0,.93,.257,.12*(8-i),i%2?oak:shade)
   }else{
    add(0,.01,0,2.37,.93,.35,jade);add(0,.01,.35,2.37,.17,.47,jade);
    for(const i of [0,1,2])add(.19+.68*i,.2,.35,.655,.72,.14,'#5bafa2');
    for(const i of [0,2.19])add(i,.11,.35,.18,.83,.26,jade);
    add(.14,1.05,.001,2.25,1.42,.022,cream);
    add(.84,1.38,.025,.57,.57,.23,shade,cylinder);
    add(.65,1.22,.255,.95,.90,.09,oak,cylinder)
   }
   if(w>3&&d>2.6){
    const u=w/q-1.08,t=d/q-1.08;
    add(u,t,0,.39,.39,.32,cream,cylinder);add(u-.055,t-.03,.3,.5,.45,.42,jade,cylinder);add(u+.06,t+.03,.71,.3,.31,.16,green,cylinder)
   }
  }
  const storey=2.7;
  function space(r,f,base){
   const x=+r.x,z=+r.y,w=+r.w,d=+r.h,cx=x+w/2,cz=z+d/2,active=r.id===model.roomId&&f.id===model.floorId;
   const accent=active?green:ash;
   const tiled=/wc|toilet|bad|keuken|hal|gang|inkom/.test(r.name.toLowerCase());
   part(cx,base-.156,cz,w,.23,d,dark);
   part(cx,base-.035,cz,w-.025,.07,d-.025,surface(w,d,tiled));
   const wall=all?1.52:shortPhoto(r.photo)?1.6:.97;
   part(cx,base+wall/2,z+.065,w-.014,wall,.13,cream);
   part(x+.065,base+wall/2,cz,.13,wall,d-.02,white);
   part(cx,base+wall+.025,z+.065,w,.05,.13,accent);
   part(x+.065,base+wall+.025,cz,.13,.05,d,accent);
   part(x+w-.047,base+.09,cz,.094,.18,d-.01,white);
   part(cx,base+.09,z+d-.047,w-.01,.18,.094,cream);
   part(x+w-.046,base+.20,cz,.10,.04,d,accent);
   part(cx,base+.20,z+d-.046,w,.04,.1,accent);
   if(active){
    for(const side of [.19,w-.19])part(x+side,base+.017,cz,.067,.028,d-.34,green);
    for(const end of [.19,d-.19])part(cx,base+.017,z+end,w-.34,.028,.067,green)
   }
   if(shortPhoto(r.photo)){
    const ww=Math.min(w-.37,2.7);
    part(cx,base+.85,z+.143,ww,1.31,.026,dark);
    photo(r.photo,cx,base+.85,z+.163,ww-.092,1.22)
   }else if(w>2.4){
    const ww=Math.min(1.9,w*.52);
    part(cx,base+wall*.63,z+.135,ww,wall*.52,.032,blue);
    part(cx,base+wall*.63,z+.159,.045,wall*.54,.04,white);
    part(cx,base+wall*.37,z+.18,ww+.1,.056,.12,white)
   }
   furniture(r,base);
   if(!all){
    const b=button(overlay,r.name,palette(active),()=>choice(r,null,f));
    b.setAttribute('aria-pressed',String(active));b.dataset.room=r.id;
    make(b,'span','overflow:hidden;text-overflow:ellipsis;',r.name);
    markers.push({b,at:new T.Vector3(cx,base+.54,cz),priority:active?4:2,room:true});
    for(const p of r.points){
     const isLight=p.kind==='light',chosen=active&&p.id===model.pointId;
     const px=x+w*p.x,pz=z+d*p.y;
     const tint=isLight?'#ffd27b':'#95e4f3',fg=p.on?'#102737':tint,bg=p.on?tint:'#102b40';
     const title=r.name+' · '+p.name;
     const mark=button(overlay,title,'border:2px solid '+(chosen?'white':tint)+';border-radius:50%;width:30px;height:30px;min-width:30px;padding:4px;color:'+fg+';background:'+bg+';'+(chosen?'outline:3px solid #22dabb;box-shadow:0 0 0 5px #143b48;':''),()=>choice(r,p,f));
     mark.dataset.point=p.id;mark.setAttribute('aria-pressed',String(chosen));
     mark.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">'+
      (isLight?'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"/>':'<circle cx="12" cy="12" r="9"/><path d="M9 10v3m6-3v3"/>')+'</svg>';
     if(!active)mark.style.cssText+='width:20px;min-width:20px;height:20px;padding:1px;border-width:1px;';
     markers.push({b:mark,at:new T.Vector3(px,base+.31,pz),priority:chosen?5:active?3:1});
     part(px,base+.075,pz,.19,.14,.19,isLight?'#f4b24e':blue,cylinder)
    }
   }
  }
  levels.forEach((f,i)=>{
   const base=i*storey;
   if(all){
    part((xmin+xmax)/2,base-.319,(zmin+zmax)/2,spanX+.18,.115,spanZ+.18,dark);
    if(f.rooms.length){
     const r=f.rooms.find(el=>el.id===model.roomId)||f.rooms[0];
     const b=button(overlay,f.name,palette(f.id===model.floorId),()=>choice(r,null,f));
     b.dataset.floor=f.id;make(b,'span','overflow:hidden;text-overflow:ellipsis;',f.name);
     markers.push({b,at:new T.Vector3(xmin,base+.28,zmax),priority:3,room:true})
    }
   }
   for(const r of f.rooms)space(r,f,base)
  });
  if(all&&shortPhoto(model.facade)){
   const width=Math.min(spanX,4.4),h=Math.min(2.1,width*.67),x=xmax-width/2;
   part(x,h/2-.16,zmax+.044,width,h,.12,white);
   photo(model.facade,x,h/2-.16,zmax+.11,width-.08,h-.08)
  }
  finish();

  const top=(levels.length-1)*storey+1.68;
  const center=new T.Vector3((xmin+xmax)/2,(top-.42)/2,(zmin+zmax)/2);
  const old=angles55.get(container);
  eye.position.copy(old?.all===all?old.offset:new T.Vector3(.55,all?.65:1.75,1).normalize().multiplyScalar(48)).add(center);
  eye.zoom=old?.all===all&&old.floor===model.floorId?old.zoom:1;
  controls=new OrbitControls(eye,canvas);
  controls.enablePan=false;controls.enableDamping=false;controls.rotateSpeed=.75;controls.zoomSpeed=.72;
  controls.minPolarAngle=.1;controls.maxPolarAngle=Math.PI*.468;controls.minZoom=.65;controls.maxZoom=3.5;
  controls.target.copy(center);controls.update();
  let lastZoom=eye.zoom;
  listen(controls,'change',()=>{
   if(Number.isFinite(eye.zoom))lastZoom=eye.zoom;
   else{eye.zoom=lastZoom;eye.updateProjectionMatrix()}
   redraw()
  });
  const corners=[];
  for(const x of [xmin-.12,xmax+.12])for(const y of [-.4,top])for(const z of [zmin-.12,zmax+.12])corners.push(new T.Vector3(x,y,z));
  const rects=[],proj=new T.Vector3();
  markers.sort((a,b)=>b.priority-a.priority);
  function projectLabels(width,height){
   rects.length=0;
   for(const marker of markers){
    const {b,at,room,priority}=marker;
    proj.copy(at).project(eye);
    const px=(proj.x+1)*width/2,py=(1-proj.y)*height/2;
    const radius=priority===1?10:15;
    const dx=room?Math.min(74,Math.max(33,b.title.length*3.7+12)):radius,dy=radius;
    const atEdge=px<0||py<0||px>width||py>height;
    let visible=false;
    const steps=all?[[0,0],[0,-33],[0,33],[0,-65],[0,65]]:
     room?[[0,-31],[0,26],[0,0],[-dx-20,0],[dx+20,0],[0,-64],[0,64]]:
     priority>1?[[0,0],[0,-14],[0,14],[-15,0],[15,0]]:[[0,0],[0,14],[0,-14]];
    if(!atEdge)for(const [sx,sy] of steps){
     const x=clamp(px+sx,dx+3,width-dx-3);
     const y=clamp(py+sy,dy+2,height-dy-2);
     if(rects.some(b=>Math.abs(x-b.x)<dx+b.dx+2&&Math.abs(y-b.y)<dy+b.dy+2))continue;
     rects.push({x,y,dx,dy});visible=true;
     b.style.left=Math.round(x)+'px';b.style.top=Math.round(y)+'px';
     if(room)b.style.maxWidth=dx*2+'px';
     b.style.zIndex=String(priority);
     break
    }
    b.style.display=visible?'flex':'none'
   }
  }
  let prevW=-1,prevH=-1;
  function render(){
   frame=0;if(!renderer||closed)return;
   const width=view.clientWidth,height=view.clientHeight;
   if(!width||!height)return;
   if(width!==prevW||height!==prevH){renderer.setDrawingBufferSize(width,height,Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(budget/(width*height)),(mobile?2048:3072)/Math.max(width,height)));prevW=width;prevH=height}
   eye.updateMatrixWorld();
   let extentX=0,extentY=0;
   for(const corner of corners){
    proj.copy(corner).applyMatrix4(eye.matrixWorldInverse);
    extentX=Math.max(Math.abs(proj.x),extentX);extentY=Math.max(Math.abs(proj.y),extentY)
   }
   const scale=Math.max(extentX/Math.max(1,width/2-21),extentY/Math.max(1,height/2-22));
   eye.right=width*scale/2;eye.top=height*scale/2;eye.left=-eye.right;eye.bottom=-eye.top;
   eye.updateProjectionMatrix();renderer.render(scene,eye);projectLabels(width,height);
   angles55.set(container,{all,floor:model.floorId,zoom:eye.zoom,offset:eye.position.clone().sub(center)})
  }
  const ray=new T.Raycaster(),ndc=new T.Vector2(),hit=new T.Vector3();
  const plane=new T.Plane(new T.Vector3(0,1,0),0);
  let touch=null;
  listen(canvas,'pointerdown',e=>{
   touch=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
   canvas.style.cursor='grabbing'
  });
  listen(canvas,'pointermove',e=>{if(touch&&Math.hypot(e.clientX-touch.x,e.clientY-touch.y)>6)touch=null});
  listen(canvas,'pointercancel',()=>{touch=null;canvas.style.cursor='grab'});
  listen(canvas,'pointerup',e=>{
   const begin=touch;touch=null;canvas.style.cursor='grab';
   if(!begin||e.pointerId!==begin.id||Math.hypot(e.clientX-begin.x,e.clientY-begin.y)>6)return;
   const bounds=canvas.getBoundingClientRect();
   ndc.set(2*(e.clientX-bounds.left)/bounds.width-1,1-2*(e.clientY-bounds.top)/bounds.height);
   ray.setFromCamera(ndc,eye);
   for(let i=levels.length-1;i>=0;i--){
    plane.constant=-i*storey;
    if(!ray.ray.intersectPlane(plane,hit))continue;
    const f=levels[i];
    const r=f.rooms.find(r=>hit.x>=r.x&&hit.x<=+r.x+ +r.w&&hit.z>=r.y&&hit.z<=+r.y+ +r.h);
    if(r){choice(r,null,f);return}
   }
  });
  if(typeof ResizeObserver==='function'){
   const observer=new ResizeObserver(redraw);observer.observe(view);cleaners.push(()=>observer.disconnect())
  }else listen(window,'resize',redraw);
  listen(canvas,'webglcontextlost',event=>{event.preventDefault();plan()});
  render()
 }catch(err){
  if(!closed)plan()
 }
 return cleanup
};
})();

;
;(() => {
  'use strict';
  const w = window;
  const apple = !!document.getElementById('houseTitle') && !!document.getElementById('tabs');
  const android = !apple && (!!document.querySelector('script[data-product="Android"]') ||
    location.origin === 'https://appassets.androidplatform.net');
  const busy = new Set();
  const labels = new Map([['hue','Hue'],['shelly','Shelly'],['tuya','Tuya'],['qbus','Qbus'],
    ['niko i','Niko I'],['niko ii','Niko II'],['ipbuilding','IPBuilding']]);
  const fail = () => { throw Error('Geen bevestiging ontvangen. Controleer de verbinding en vraag de stand opnieuw op.'); };
  const changed = () => { throw Error('Controleer de koppeling en vernieuw de apparatenlijst.'); };
  const power = v => typeof v === 'boolean' ? v : null;
  const name = v => typeof v === 'string' && v.length <= 240 ? v.trim() : '';
  let generation = 0, devices = new Map();

  async function request(path, data) {
    const options = {cache:'no-store',mode:'same-origin',redirect:'error'};
    if (data) Object.assign(options, {method:'POST',headers:{'X-Huis-Request':'1',
      'Content-Type':'application/json'},body:JSON.stringify(data)});
    const controller = !android && new AbortController();
    const timeout = controller && setTimeout(() => controller.abort(), 30000);
    try {
      const res = android ? await w.Woning.request(path,options) : await fetch(path,{...options,signal:controller.signal});
      if (!res.ok) fail();
      const result = await res.json();
      if (!result || result.error || result.ok === false) fail();
      return result;
    } finally { if (timeout) clearTimeout(timeout); }
  }
  const hub = data => request(android ? '/api/lan50' : '/api/hub',data);
  function unique(rows) {
    const map = new Map();
    for (const row of rows) map.set(row.id,map.has(row.id) ? null : row);
    return [...map.values()].filter(Boolean);
  }
  async function inventory(route) {
    if (route === 'ha') {
      const scope = w.huisToolScope?.();
      if (typeof scope !== 'string' || !/^[a-zA-Z0-9_-]{1,96}$/.test(scope) ||
          !w.huisToolSources || !w.huisToolSelected || !w.huisToolSwitch) return [];
      const rows = [];
      for (const item of w.huisToolSources()) {
        const key = item?.id;
        if (typeof key !== 'string' || !/^(?:switch|light)\.[a-z0-9_]{1,240}$/.test(key) ||
            item.kind !== key.split('.')[0] || !w.huisToolSelected(key) || !name(item.name)) continue;
        const on = item.state === 'on' ? true : item.state === 'off' ? false : null;
        rows.push({route,key,scope,id:'ha:'+scope+':'+key,name:name(item.name),
          kind:item.kind === 'light' ? 'light' : 'socket',on,canSwitch:on !== null,source:'Home Assistant'});
      }
      return unique(rows);
    }
    if (route === 'hub' && android && (await hub({op:'lan.info'})).paired !== true) return [];
    // The desktop inventory already contains its direct devices. Android has a separate local inventory.
    const local = route === 'direct';
    const result = local ? await request('/api/home') : await hub({op:'status'});
    if (!Array.isArray(result.devices)) fail();
    const rows = [];
    for (const item of result.devices) {
      const key = item?.id;
      if (typeof key !== 'string' || !/^[a-f0-9]{32}$/.test(key) ||
          !['light','switch'].includes(item.kind) || !name(item.name)) continue;
      const driver = labels.get(String(item.driver).toLowerCase());
      if (local && !['Hue','Shelly'].includes(driver)) continue;
      const source = (local ? 'Dit toestel' : 'Domoticaserver') + (driver ? ' · '+driver : '');
      rows.push({route,key,id:route+':'+key,name:name(item.name),kind:item.kind === 'light' ? 'light' : 'socket',
        on:null,canSwitch:true,source});
    }
    return unique(rows);
  }
  async function list() {
    const stamp = ++generation;
    const routes = apple ? ['ha'] : android ? ['hub','direct','ha'] : ['hub','ha'];
    const results = await Promise.all(routes.map(route => inventory(route).catch(() => null)));
    if (stamp !== generation) changed();
    const rows = results.filter(Boolean).flat();
    devices = new Map(rows.map(d => [d.id,d]));
    if (!rows.length && results.includes(null)) fail();
    return rows.map(({id,name,kind,on,source,canSwitch}) => ({id,name,kind,on,source,canSwitch}));
  }
  const same = (a,b) => !!a && !!b && a.id === b.id && a.name === b.name && a.kind === b.kind && a.source === b.source;
  async function operate(id,on) {
    const write = typeof on === 'boolean', selected = devices.get(id);
    if (!selected || document.hidden || (write && !selected.canSwitch)) changed();
    if (busy.has(id)) throw Error('Wacht tot de vorige opdracht klaar is.');
    busy.add(id);
    try {
      const current = (await inventory(selected.route)).find(d => d.id === id);
      if (document.hidden || !same(selected,current) || !same(selected,devices.get(id))) changed();
      const {key,route,scope} = current;
      let value;
      if (route === 'ha') {
        if (!write) return current.on;
        if (!current.canSwitch || scope !== w.huisToolScope()) changed();
        await w.huisToolSwitch(key,on,scope);
        // The Apple app receives the new state asynchronously. Never repeat a command to obtain confirmation.
        for (let attempt=0;attempt<7;attempt++) {
          if (attempt) await new Promise(resolve => setTimeout(resolve,250));
          const item = (await inventory('ha')).find(d => d.id === id);
          if (!same(item,current) || document.hidden) changed();
          value = item.on;
          if (value === on) break;
        }
      } else {
        const result = route === 'hub'
          ? await hub(write ? {op:'switch',id:key,on} : {op:'read',id:key})
          : await request(write ? '/api/devices/set' : '/api/devices/status',write ? {id:key,on} : {id:key});
        if (result.reachable === false || result.stale || (result.id != null && result.id !== key)) fail();
        value = power(route === 'hub' ? result.on : result.output);
      }
      if (!same(selected,devices.get(id)) || (write && value !== on)) fail();
      return value;
    } catch { fail(); }
    finally { busy.delete(id); }
  }
  w.houseDevices55 = Object.freeze({
    list,read:id => operate(id),
    async set(id,on) {
      if (typeof on !== 'boolean') throw Error('Kies Aan of Uit.');
      if (navigator.userActivation?.isActive === false) throw Error('Tik opnieuw op Aan of Uit.');
      return operate(id,on);
    }
  });
})();

;
/* Woningeditor. Private photos and choices stay in this browser profile. */
;(()=>{
'use strict';
const h=document.createElement('div');h.id='woningeditor55';document.body.appendChild(h);
const shadow=h.attachShadow({mode:'open'});
const styles=document.createElement('style');styles.textContent=":host{color-scheme:dark;font:500 15px/1.45 system-ui,sans-serif;letter-spacing:normal;color:#e8f4ff;--mint:#87f1d7;--line:#2e455b;--muted:#aec4d6;--panel:#122337}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\ndialog:focus-visible{outline:none}\ndialog{text-align:left}\ndialog{background:#0b192a;color:#ecf5ff;width:min(1480px,99vw);height:min(1050px,99vh);height:min(1050px,99dvh);max-width:100%;max-height:100%;padding:0;margin:auto;overflow:hidden;border:1px solid var(--line);border-radius:20px;box-shadow:0 20px 70px #03081688}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#030b16d9}\nheader,button,.brand,.action,.floors,.row,.pic,.modes,.switch,.pointRow,h3{display:flex;align-items:center;gap:8px}\nheader{padding:14px 20px;justify-content:space-between;border-bottom:1px solid var(--line);gap:10px}\n.brand>svg{width:37px;height:37px;color:var(--mint);margin-right:4px}\n.brand b{font-size:clamp(17px,2vw,22px);line-height:1.2}\n.brand small{font-weight:750;color:#7dc2c6;font-size:10px;letter-spacing:1.5px}\nsmall{display:block;color:var(--muted);font-size:12px}\n#saved{margin-right:8px}\nbutton,input,select{font:inherit;font-weight:600;line-height:1.25;font-size:14px;min-height:44px;background:#1a3249;border:1px solid #36526a;color:#e8f4ff;border-radius:12px;max-width:100%;padding:10px 12px}\nbutton{cursor:pointer;justify-content:center;flex-shrink:0;touch-action:manipulation;transition:color .12s,background .12s}\nbutton:hover{border-color:#7ee6d7;background:#22435b}\nbutton:active{background:#24516b}\nbutton:disabled{opacity:.48;cursor:default}\nbutton svg{flex:none}\nbutton.link,button.danger{background:transparent;color:var(--mint);border:0}\nbutton.danger{color:#ffb2b1}\nbutton.accent,.chosen,.chosen:hover{background:var(--mint);color:#082834;border-color:transparent}\nbutton.soft{color:#b4faeb;background:#133e48;border-color:#265962}\n:focus-visible{outline:3px solid #f8c662;outline-offset:1px}\n.floors{padding:12px 20px;overflow:auto;position:relative;scrollbar-width:thin}\n.floors button{min-width:100px;max-width:none;white-space:nowrap}\nmain{flex:1;display:grid;min-height:0;grid-template-columns:minmax(0,1fr) clamp(310px,29%,390px);gap:14px;padding:0 18px 16px}\naside,section{background:var(--panel);border:1px solid var(--line);border-radius:18px;min-height:0;min-width:0}\nsection{display:flex;flex-direction:column;overflow:hidden;background:radial-gradient(ellipse at 60% 40%,#203f56,#102236 70%)}\n.modes{padding:10px 10px 7px;justify-content:center}\n.modes button:not(.chosen),.switch button:not(.chosen){background:#102036;color:var(--muted);border-color:transparent}\n.modes button{min-width:86px}\n#canvas{flex:1;min-height:0;position:relative;overflow:hidden;isolation:isolate}\n.board{position:absolute;inset:0;display:grid;place-items:center;container-type:size;padding:8px}\n#grid{position:relative;width:min(100%,133.33cqh);aspect-ratio:4/3;background-color:#132b41;background-image:linear-gradient(to right,#71a6c626 1px,transparent 1px),linear-gradient(to bottom,#71a6c626 1px,transparent 1px);background-size:8.33333% 11.11111%;border:1px solid #6c93a963;box-shadow:0 10px 30px #020f203d}\n#grid>img{width:100%;height:100%;object-fit:fill;opacity:.76;pointer-events:none}\n.room{position:absolute;border:1px solid #93bbd9;background:#295777ad;display:grid;place-items:center}\n.room:nth-of-type(3n){background:#354f71c7}\n.room.active{z-index:2;background:#20635bd9;box-shadow:inset 0 0 0 2px var(--mint);border-color:var(--mint);touch-action:none}\n.room.active.bad{background:#ac4244e0}\n.room.active:has(.handle) .dot{display:none}\n.trace .room{background:#183c55a6}\n.trace .room.active{background:#1663589e}\n.room .label{min-height:0;position:absolute;inset:0;width:100%;height:100%;flex-direction:column;gap:3px;background:none;border:0;padding:2px;white-space:nowrap;border-radius:0;overflow:hidden;color:white;font-size:clamp(11px,2.7cqw,17px)}\n.label span,.label small{max-width:100%;text-overflow:ellipsis;overflow:hidden}\n.label small{font-size:clamp(10px,2cqw,12px);color:#d2e8fc}\n.room.small .label small,.active:has(.dot) .label small{display:none}\n.room.active:has(.dot) .label span{transform:translateY(-28px)}\n.dot,.handle{position:absolute;min-height:0;width:34px;height:34px;padding:0;border-radius:50%;touch-action:none;transform:translate(-50%,-50%);background:#152b45;color:#d4eaff;border:1px solid #96cbf4;box-shadow:0 3px 8px #0005}\n.dot.light{color:#ffd37c;border-color:#ffd783;background:#493817}\n.dot.lit{background:#ffe5a7;color:#412600;box-shadow:0 0 36px #ffdb77bb}\n.dot.selected{z-index:2;outline:3px solid white;outline-offset:2px}\n.handle{right:-2px;bottom:-2px;background:#8df7de;color:#123445;transform:none;border-radius:10px 0 0 0;font-size:21px;cursor:nwse-resize}\n.placing .room.active{cursor:crosshair}\n.placing .active>*{pointer-events:none}\n#msg{padding:10px 14px;min-height:40px;text-align:center;margin:0;background:#0d1d2e;color:#b9daef;font-size:13px}\naside{overflow:auto;padding:14px;scrollbar-width:thin}\naside>*+*,.section>*+*,.review>*+*{margin:11px 0 0}\naside>button,.section>button,.review>button{width:100%}\n.switch{background:#102036;border:1px solid var(--line);padding:3px;border-radius:14px;gap:2px}\n.switch button{padding:8px 4px;flex:auto;min-width:0;font-size:13px}\nh3{margin:0;font-size:17px}\np{font-size:13px;color:var(--muted);line-height:1.5}\n.section{border-top:1px solid var(--line);padding-top:15px;margin-top:16px}\nlabel{display:block;font-size:13px;color:var(--muted);font-weight:600;min-width:0}\nselect,input{display:block;width:100%;margin-top:5px;font-size:16px;background:#0c1c2d}\n.row,.pic{flex-wrap:wrap}\n.row button,.pic button:not(.tiny){flex:1 1 auto;padding:10px;min-width:0;overflow-wrap:anywhere}\n.pic img{object-fit:cover;width:56px;height:48px;border-radius:9px}\n.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n.pair button{padding:9px 5px;gap:4px;font-size:13px}\n.pointRow{text-align:left;padding:10px 11px;background:#132a40}\n.pointRow>span:first-of-type{flex:1;min-width:0;overflow-wrap:anywhere}\n.pointRow small{font-weight:450;margin-top:4px}\n.tag{color:#acdbf5;background:#20405b;border-radius:6px;padding:4px 7px;font-size:11px;font-weight:650}\n@media(max-height:700px){header{padding:6px 12px}.brand small{display:none}.floors{padding:6px 12px}.modes{padding:5px}.modes button{min-height:39px}main{padding:0 10px 8px;gap:9px}#msg{padding:6px;min-height:30px}}\n@media(max-width:800px){dialog{width:100vw;height:100dvh;border-radius:0}.brand small,#saved{display:none}.brand>svg{width:24px}.brand{gap:3px}.floors{padding:6px 10px}.floors button{min-width:0}header{padding:7px 10px}.modes{padding:4px;gap:3px}.modes button{min-width:0;font-size:13px;gap:5px;padding:7px 10px;min-height:39px}main{gap:6px;padding:0 6px 6px;grid-template-columns:minmax(0,1fr) 294px}.dot{width:26px;height:26px}.dot svg{width:16px}#msg{font-size:12px;min-height:28px;padding:6px}aside{padding:10px}}\n@media(max-width:670px),(max-width:800px) and (orientation:portrait){main{grid-template-columns:1fr;grid-template-rows:minmax(305px,54%) minmax(160px,1fr);overflow:auto}.modes button{flex:1 1 auto}.dot{width:24px;height:24px}.room.active:has(.dot) .label span{transform:translateY(-20px)}.room .label small{display:none}.action .tiny{padding:8px}#saved{display:block;font-size:10px;margin:0;max-width:64px}.action{gap:4px}}\n@media(max-width:420px){header button[data-act=close]{font-size:0;gap:0}.brand b{font-size:15px}}\n@media(max-height:460px) and (orientation:landscape){main{grid-template-columns:minmax(0,1fr) 280px;grid-template-rows:minmax(225px,1fr)}.floors button,header button{min-height:34px;padding:5px 9px}header,.floors{padding:3px 10px}.dot{width:21px;height:21px}}\n";shadow.append(styles);
const id=()=>Array.from(crypto.getRandomValues(new Uint32Array(2)),n=>n.toString(36)).join('-');
const round=v=>Math.round(v*10)/10,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)), esc=v=>String(v??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyphs={cube:'M12 2 2 7.5v10L12 23l10-5.5v-10L12 2Zm0 11L2 7.5M12 13l10-5.5M12 13v10',plus:'M4 12h16M12 4v16',close:'M5 5l14 14m0-14L5 19',back:'M19 11H5l6-6m-6 6 6 6',photo:'M2 5h20v15H2zM2 17l6-6 4 4 3-3 7 6M16 9h1',light:'M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9H9Zm1 4h4',socket:'M4 3h16v18H4zM9 11v2m6-2v2M12 6v1m0 10v1',plan:'M3 3h18v18H3zM10 3v8m0 5v5m0-10h5m3 0h3',floor:'m12 3 10 5-10 5L2 8l10-5Zm10 10-10 5-10-5m20 5-10 5-10-5',edit:'m3 21 5-1L21 7l-4-4L4 16l-1 5ZM14 6l4 4',up:'M12 20V4m-6 6 6-6 6 6',down:'M12 4v16m6-6-6 6-6-6',undo:'M9 4 3 10l6 6m-6-6h10c9 0 9 10 0 10',power:'M12 2v10M6 5a9 9 0 1 0 12 0',all:'M3 11 12 3l9 8v10H3zM9 21v-7h6v7'};
const icon=x=>'<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="'+glyphs[x]+'"/></svg>';
const btn=(a,t,i='',css='',attrs='')=>'<button type="button" class="'+css+'" data-act="'+a+'" '+attrs+'>'+(i?icon(i):'')+esc(t)+'</button>';
const types={light:['Plafondlamp','Inbouwspot','Hanglamp','Wandlamp','Ledstrip','Staanlamp','Buitenlamp'],socket:['Enkel','Dubbel','Met USB','Inbouw','Opbouw','Slimme stekker','Buitenstopcontact']};
const names={light:'Lichtpunt',socket:'Stopcontact'};
function point(kind,i,x,y){return {id:id(),kind,name:names[kind]+' '+i,type:types[kind][0],x,y,preview:false,device:''}}
function room(name,x,y,w,h,filled=false){
 const points=filled?[point('light',1,.5,.5),...[[.16,.16],[.84,.16],[.84,.84],[.16,.84],[.5,.84]].map(([x,y],i)=>point('socket',i+1,x,y))]:[];
 return {id:id(),name,x,y,w,h,points};
}
const floor=(name,rooms=[])=>({id:id(),name,rooms});
function sample(){
 const f=floor('Gelijkvloers',[room('Living',1,.7,5.6,4.6,true),room('Keuken',6.6,.7,4.4,4.6),room('Hal',1,5.3,3,3),room('Bureau',4,5.3,7,3)]);
 const u=floor('Boven',[room('Slaapkamer',1,1,6,6),room('Badkamer',7,1,4,6)]);
 return {floors:[f,u],floorId:f.id,roomId:f.rooms[0].id};
}
const presets=/*PRESET55*/null;
const storeName='mh3d-editor-v1'+(presets?'-prive':'-eigen');
let db,chain=Promise.resolve(),model,undo=[],mode='plan',tab='room',selected='',message='',placement='',drag,container,cleanup,rev=0,devices=[],saveState='',ms=0,busy=false,preview=null;
const dlg=document.createElement('dialog');dlg.setAttribute('aria-label','Woningeditor');shadow.appendChild(dlg);
const $=s=>shadow.querySelector(s),F=()=>model.floors.find(f=>f.id===model.floorId)||model.floors[0],R=()=>F().rooms.find(r=>r.id===model.roomId),P=()=>R()?.points.find(p=>p.id===selected);
const allPoints=()=>model.floors.flatMap(f=>f.rooms.flatMap(r=>r.points));
function storage(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open(storeName,1);
  req.onupgradeneeded=()=>req.result.createObjectStore('plans');
  req.onerror=req.onblocked=()=>reject(Error());
  req.onsuccess=()=>{db=req.result;db.onversionchange=()=>{db.close();db=null};
   const read=db.transaction('plans').objectStore('plans').get('home');
   read.onerror=()=>reject(Error());read.onsuccess=()=>resolve(read.result)
  };
 });
}
function stamp(txt){saveState=txt;if($('#saved'))$('#saved').textContent=txt}
function save(){
 const value=JSON.stringify(model),epoch=++ms;
 stamp('Opslaan…');
 chain=chain.then(()=>new Promise((resolve,reject)=>{
  const t=db.transaction('plans','readwrite');t.oncomplete=resolve;t.onerror=t.onabort=reject;
  t.objectStore('plans').put(value,'home')
 })).then(()=>{if(epoch===ms)stamp('Lokaal bewaard')},()=>{if(epoch===ms){stamp('Niet bewaard');tell('Lokale opslag lukt niet. Controleer de vrije ruimte en hou dit venster open.')}})
}
function remember(){
 const copy=JSON.stringify(model);undo.push(copy);
 while(undo.length>14||undo.length>1&&undo.reduce((n,a)=>n+a.length,0)>26000000)undo.shift()
}
function tell(t){message=t;if($('#msg'))$('#msg').textContent=t}
function update(t){message=t||'';placement='';save();render()}
function focusRoom(r,p=''){model.roomId=r?.id||'';selected=p;tab=p?'point':'room';placement='';message=''}
function changeFloor(f){model.floorId=f.id;focusRoom(f.rooms[0]);if(mode==='all')mode='three'}
function fits(f,r){
 return [r.x,r.y,r.w,r.h].every(Number.isFinite)&&r.w>=.6&&r.h>=.6&&r.x>=0&&r.y>=0&&r.x+r.w<=12.001&&r.y+r.h<=9.001&&!f.rooms.some(b=>b.id!==r.id&&r.x<b.x+b.w-.001&&b.x<r.x+r.w-.001&&r.y<b.y+b.h-.001&&b.y<r.y+r.h-.001);
}
function free(f){
 for(const [w,h] of [[3,3],[2,2],[1,1],[.6,.6]])for(let y=0;y<=90-h*10;y++)for(let x=0;x<=120-w*10;x++){
 const r={x:x/10,y:y/10,w,h};if(fits(f,r))return r;
 }
}
const input=(label,k,v,number=false,max=12)=>'<label>'+label+'<input data-field="'+k+'" '+(number?'type="number" step="0.1" max="'+max+'" min="'+(k==='w'||k==='h'?'.6':'0')+'"':'maxlength="38" type="text"')+' value="'+esc(v)+'"></label>';
const picker=(label,k,options,current)=>'<label>'+esc(label)+'<select data-field="'+k+'">'+options.map(([v,t])=>'<option value="'+esc(v)+'" '+(current===v?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>';
const tag=(t)=>'<span class="tag">'+esc(t)+'</span>';
const picture=(key,title,data)=>'<div class="pic">'+(data?'<img alt="" src="'+data+'">':'')+btn('photo:'+key,title,'photo','soft')+(data?btn('remove:'+key,'','close','tiny','aria-label="Foto verwijderen"'):'')+'</div>';
function device(p){return p.device&&devices.find(d=>d.id===p.device)}
function status(p){const d=device(p);return !p.device?'Ontwerp':!d?'Controle nodig':d.on==null?'Onbekend':d.on?'Aan':'Uit'}
function pointDetails(r,p){
 const d=device(p);
 const options=[['','Alleen in ontwerp'],...devices.filter(x=>x.kind===p.kind).map(x=>[x.id,x.name+' · '+x.source])];
 if(p.device&&!d)options.push([p.device,'Eerder gekoppeld · controle nodig']);
 return btn('back','Alle punten','back','link')+
 input('Naam','pointName',p.name)+picker('Soort '+names[p.kind].toLowerCase(),'type',types[p.kind].map(x=>[x,x]),p.type)+
 '<div class="pair">'+input('Vanaf links (%)','px',round(p.x*100),true,100)+input('Vanaf boven (%)','py',round(p.y*100),true,100)+'</div>'+
 '<div class="section"><h3>Slim bedienen</h3>'+
 (!p.device&&p.kind==='light'?btn('preview',p.preview?'Voorbeeldlicht uit':'Voorbeeldlicht aan','light',p.preview?'accent':'soft'):'')+
 (window.houseDevices55?btn('devices',devices.length?'Lijst vernieuwen':'Toestellen ophalen','power','soft')+
 picker('Gekoppeld toestel','device',options,p.device)+
 (d?'<p>'+esc(d.name)+' · '+status(p)+'</p><div class="row">'+btn('read','Stand opvragen')+(d.canSwitch?btn('on','Aan','','accent')+btn('off','Uit'):'')+'</div>':'<p>Kies een eerder toegevoegd toestel. De naam of de foto maakt een punt op zichzelf niet bedienbaar.</p>'):
 '<p>Deze lokale proef toont het ontwerp. Met de volledige app koppel je hier een slimme lamp of schakelbare stekker.</p>')+
 '</div>'+btn('deletePoint','Punt verwijderen','','danger');
}
function details(){
 const f=F(),r=R(),p=P(),i=model.floors.indexOf(f);
 if(tab==='point'&&p)return pointDetails(r,p);
 if(tab==='photos')return '<h3>Foto naar 3D</h3><p>Foto’s blijven op dit toestel. Kies een JPG, PNG of WebP tot 12 MB.</p>'+
 picture('facade',model.facade?'Andere gevel':'Gevel toevoegen',model.facade)+'<p>Voor het aanzicht van het hele huis. Neem de foto recht van voren.</p>'+
 (r?picture('room','Wand van '+r.name,r.photo)+'<p>Deze foto komt op de kamerwand in 3D.</p>':'')+
 '<div class="section"><h3>Plattegrond herkennen</h3><p>Gebruik een recht gefotografeerde tekening met donkere muren op wit. Kijk het voorstel na en corrigeer de maten. Er komt een nieuwe verdieping bij.</p>'+
 btn('photo:scan','Plattegrond kiezen','photo','accent')+'</div>'+picture('plan','Onderlegger voor '+f.name,f.plan)+'<p>Gebruik een tekening als achtergrond om zelf kamers te plaatsen.</p>';
 if(tab==='floor')return '<h3>Verdieping</h3>'+input('Naam','floorName',f.name)+'<div class="row">'+btn('lower','Lager','down','',!i?'disabled':'')+btn('higher','Hoger','up','',i===model.floors.length-1?'disabled':'')+'</div>'+
 '<p>De eerste verdieping in de rij ligt het laagst. De indeling is een schets met een werkvlak van 12 bij 9 meter.</p>'+btn('floor+','Verdieping toevoegen','plus','soft')+btn('deleteFloor','Verdieping verwijderen','','danger',model.floors.length===1?'disabled':'');
 const roomPick=picker('Ruimte','choose',f.rooms.map(a=>[a.id,a.name]),r?.id);
 if(!r)return '<h3>Lege verdieping</h3><p>Voeg een kamer toe of begin met de foto van een plattegrond.</p>'+btn('room+','Kamer toevoegen','plus','accent')+btn('photos','Foto toevoegen','photo');
 const rows=r.points.map((z,i)=>'<button data-act="point:'+z.id+'" class="pointRow">'+icon(z.kind)+'<span><b>'+esc(z.name)+'</b><small>'+esc(z.type)+'</small></span>'+tag(status(z))+'</button>').join('');
 if(tab==='edit')return btn('back','Terug naar de kamer','back','link')+input('Kamernaam','roomName',r.name)+
 '<div class="pair">'+input('Breedte (m)','w',r.w,true)+input('Diepte (m)','h',r.h,true,9)+input('Vanaf links (m)','x',r.x,true)+input('Vanaf boven (m)','y',r.y,true,9)+'</div><p>Versleep deze kamer op het plan. Trek aan de hoek rechtsonder om ze te vergroten of te verkleinen.</p>'+btn('back','Klaar','','accent')+btn('deleteRoom','Kamer verwijderen','','danger');
 return roomPick+'<div class="row">'+btn('edit','Kamer wijzigen','edit')+btn('room+','Kamer','plus')+'</div>'+btn('mode:solo','Deze kamer in 3D','cube',mode==='solo'?'accent':'soft')+
 '<div class="section"><h3>Aansluitingen '+tag(r.points.length)+'</h3><div class="pair">'+btn('add:light','Lichtpunt','light',placement==='light'?'accent':'soft')+btn('add:socket','Stopcontact','socket',placement==='socket'?'accent':'soft')+'</div>'+
 (placement?'<div class="row">'+btn('cancel','Annuleer')+btn('center','Vrije plaats','','accent')+'</div>':'')+
 (!r.points.length?'<p>Kies een punt en tik daarna op de juiste plek in de kamer.</p>'+btn('kit','5 stopcontacten + 1 lichtpunt','plus'):'')+rows+'</div>';
}

function rect(r){return 'left:'+r.x/12*100+'%;top:'+r.y/9*100+'%;width:'+r.w/12*100+'%;height:'+r.h/9*100+'%'}
function coord(p){return 'left:'+p.x*100+'%;top:'+p.y*100+'%'}
function plan(f,scan=false){
 return '<div class="board"><div id="grid" class="'+(f.plan?'trace':'')+(placement?' placing':'')+'">'+
 (f.plan?'<img src="'+f.plan+'" alt="Plattegrond">':'')+
 f.rooms.map((r,i)=>{
 const active=!scan&&r===R();
 return '<div class="room '+(active?'active ':'')+(r.w<1.6||r.h<1.3?'small':'')+'" data-room="'+r.id+'" style="'+rect(r)+'">'+
 '<button class="label" data-act="room:'+r.id+'" '+(scan?'disabled':'')+'><span>'+esc(r.name)+'</span><small>'+r.w+' × '+r.h+' m</small></button>'+
 (active?r.points.map((p,j)=>'<button data-act="point:'+p.id+'" title="'+esc(p.name)+'" aria-label="'+esc(p.name)+'" class="dot '+p.kind+(p.id===selected?' selected':'')+((device(p)?.on??(!p.device&&p.preview))?' lit':'')+'" style="'+coord(p)+'">'+icon(p.kind)+'</button>').join(''):'')+
 (active&&tab==='edit'?'<button class="handle" aria-label="Kamerformaat aanpassen">↘</button>':'')+'</div>';
 }).join('')+'</div></div>'
}
function clearView(){rev++;cleanup?.();cleanup=undefined}
function showView(){
 const version=rev;
 const floors=model.floors.map(f=>({...f,rooms:f.rooms.filter(r=>mode!=='solo'||r===R()).map(r=>({...r,points:(r===R()?r.points:[]).map(p=>({...p,on:p.device?device(p)?.on===true:p.preview}))}))}));
 window.houseView55(container,{...model,floors,pointId:selected,whole:mode==='all',retry:()=>{if(rev===version&&dlg.open&&!busy)render()}},(rid,pid,fid)=>{
  if(version!==rev)return;
  const f=model.floors.find(z=>z.id===fid)||F(),r=f.rooms.find(z=>z.id===rid);if(!r)return;
  if(mode==='all')changeFloor(f);focusRoom(r,pid||'');render()
 }).then(fn=>{if(rev!==version)fn?.();else cleanup=fn}).catch(()=>{if(rev===version){mode='plan';message='3D is niet beschikbaar. Je kunt verder op het plan.';render()}})
}
function render(){
 clearView();
 const f=F(),r=R();
 const s=preview?'<div class="review"><h3>Voorstel controleren</h3><p>'+preview.rooms.length+' kamers gevonden. De maten zijn geschat. Controleer muren en openingen zelf. Na toevoegen kun je alles wijzigen.</p>'+btn('accept','Als verdieping toevoegen','plus','accent')+btn('reject','Annuleren')+'</div>':
 '<div class="switch">'+[['room','Kamer'],['floor','Verdieping'],['photos','Foto’s']].map(([k,t])=>btn(k,t,'',k===(['edit','point'].includes(tab)?'room':tab)?'chosen':'')).join('')+'</div>'+details();
 dlg.innerHTML='<header><div class="brand">'+icon('cube')+'<div><b>Woningeditor</b><small>MIJN HUIS 3D &nbsp; / &nbsp; PORTALPC</small></div></div><div class="action"><small id="saved">'+esc(saveState)+'</small>'+btn('undo','', 'undo','tiny','aria-label="Ongedaan maken" '+(!undo.length||preview?'disabled':''))+btn('close','Sluiten','close')+'</div></header>'+
 '<div class="floors" '+(preview?'inert':'')+'>'+model.floors.map(a=>btn('select:'+a.id,a.name,'floor',a===f?'chosen':'')).join('')+btn('floor+','Verdieping','plus','link')+'</div>'+
 '<main><section><div class="modes">'+(preview?'<strong>Nieuwe verdieping</strong>':[['plan','Plan','plan'],['three','3D','cube'],['all','Hele huis','all']].map(([key,t,i])=>btn('mode:'+key,t,i,key===mode?'chosen':'')).join(''))+'</div>'+
 '<div id="canvas">'+(preview?plan(preview,true):mode==='plan'?plan(f):'')+'</div><p id="msg" role="status">'+esc(message||(placement?'Tik in '+r.name+' om het punt te plaatsen.':mode==='plan'?'Tik op een kamer. Versleep een punt om het te plaatsen.':'Draai en zoom. Tik op een kamer of een punt.'))+'</p></section>'+
 '<aside>'+s+'</aside></main><input id="pic" type="file" accept="image/jpeg,image/png,image/webp" hidden>';
 if(!preview&&mode!=='plan'){container=$('#canvas');showView()}
 if(!preview&&mode==='plan'&&R()&&R().points.length&&tab==='edit')tell('Versleep de kamer of trek aan de hoek. Kies Klaar om de punten te zien.');
 const current=$('.floors .chosen');if(current)current.parentElement.scrollLeft=Math.max(0,current.offsetLeft-current.parentElement.offsetWidth/2+current.offsetWidth/2);
}
function ratios(e,el,min=0,max=1){const b=el.getBoundingClientRect();return {x:clamp((e.clientX-b.left)/b.width,min,max),y:clamp((e.clientY-b.top)/b.height,min,max)}}
function snap(n){return Math.round(n*1000)/1000}
function place(x,y){
 const r=R();if(r.points.length>=32)return tell('Maximaal 32 punten per kamer.');
 const i=r.points.filter(p=>p.kind===placement).length+1,p=point(placement,i,snap(x),snap(y));
 remember();r.points.push(p);focusRoom(r,p.id);update('Punt geplaatst. Kies het type en eventueel een toestel.')
}
dlg.addEventListener('pointerdown',e=>{
 const hit=e.target.closest('.room.active');drag=null;
 if(!hit||preview||busy||!e.isPrimary||e.button!==0)return;
 const dot=e.target.closest('.dot'),r=R(),grid=$('#grid');
 if(placement){const pos=ratios(e,hit,.03,.97);place(pos.x,pos.y);return}
 if(!dot&&tab!=='edit')return;
 const item=dot?r.points.find(z=>z.id===dot.dataset.act.split(':')[1]):r;
 drag={el:dot||hit,before:{...item},item,base:ratios(e,dot?hit:grid),area:dot?hit:grid,pid:e.pointerId,resizing:e.target.closest('.handle'),dot,hit};
 e.target.setPointerCapture(e.pointerId);
});
dlg.addEventListener('pointermove',e=>{
 const d=drag;if(!d||e.pointerId!==d.pid)return;
 const at=ratios(e,d.area),dx=at.x-d.base.x,dy=at.y-d.base.y;
 if(!d.moved&&Math.abs(dx)+Math.abs(dy)<.012)return;
 const next={...d.before};d.moved=true;
 if(d.dot){
  next.x=snap(clamp(next.x+dx,.02,.98));next.y=snap(clamp(next.y+dy,.02,.98));d.el.style.cssText=coord(next)
 }else{
  if(d.resizing){next.w=round(clamp(next.w+12*dx,.6,12-next.x));next.h=round(clamp(next.h+9*dy,.6,9-next.y))}
  else{next.x=round(clamp(next.x+12*dx,0,12-next.w));next.y=round(clamp(next.y+9*dy,0,9-next.h))}
  d.el.classList.toggle('bad',!fits(F(),next));d.el.style.cssText=rect(next)
 }
 d.next=next;
});
dlg.addEventListener('pointercancel',()=>{if(drag?.moved)render();drag=null});
dlg.addEventListener('pointerup',e=>{
 const d=drag;drag=null;if(!d?.moved||d.pid!==e.pointerId)return;
 if(!d.dot&&!fits(F(),d.next)){message='Kamers mogen elkaar niet overlappen.';render();return}
 remember();Object.assign(d.item,d.next);if(d.dot)focusRoom(R(),d.item.id);update()
});
function blocked(){message='Die maat past niet. Kies een vrije plaats binnen 12 × 9 m.';render()}
function change(el){
 const k=el.dataset.field,v=el.value.trim(),r=R(),p=P(),f=F();
 if(!k||busy)return;
 if(k==='choose'){focusRoom(f.rooms.find(z=>z.id===v));render();return}
 if(!v&&k!=='device'){message='Vul een waarde in.';render();return}
 if(['w','h','x','y'].includes(k)&&!fits(f,{...r,[k]:round(+v)}))return blocked();
 if(k==='device'&&v&&(!devices.some(d=>d.id===v&&d.kind===p.kind)||allPoints().some(z=>z!==p&&z.device===v))){
  message='Dit toestel is al gekoppeld of niet beschikbaar.';render();return
 }
 remember();
 if(k==='roomName')r.name=v.slice(0,38);
 else if(k==='floorName')f.name=v.slice(0,38);
 else if(k==='pointName')p.name=v.slice(0,38);
 else if(k==='px'||k==='py')p[k[1]]=clamp(snap(+v/100),.02,.98);
 else if(k==='type')p.type=v;
 else if(k==='device'){p.device=v;p.preview=false}
 else if(['w','h','x','y'].includes(k))r[k]=round(+v);
 update(k==='device'?'Koppeling opgeslagen. Er is niets geschakeld.':'')
}
async function ingest(file,key){
 if(!file)return;
 const f=F(),r=R();busy=true;tell('Foto lokaal verwerken…');
 try{
  const data=await window.housePhoto55.read(file);
  if(key==='scan'){
   const found=await window.housePhoto55.detect(data);
   const rooms=found.map((o,i)=>room('Kamer '+(i+1),o.x,o.y,o.w,o.h));
   preview={...floor('Plan '+(model.floors.length+1),rooms),plan:data};
   if(!rooms.every(z=>fits(preview,z)))preview.rooms=[];
   message=preview.rooms.length?'Controleer de voorgestelde kamers.':'Geen gesloten kamers gevonden. Je kunt de foto als onderlegger gebruiken.';
   render();return
  }
  remember();if(key==='plan'){f.plan=data;mode='plan'}else if(key==='facade'){model.facade=data;mode='all'}else{r.photo=data;mode='three'}update()
 }catch(e){tell(e.message||'Kies een geldige afbeelding.')}finally{busy=false}
}
dlg.addEventListener('change',e=>{
 if(e.target.id==='pic')ingest(e.target.files[0],e.target.dataset.key);else change(e.target)
});
async function smart(action){
 const p=P(),d=device(p);if(!p||!window.houseDevices55)return;
 if(['on','off'].includes(action)){
  if(!d?.canSwitch)return;
  if(!confirm('Wil je '+d.name+' echt '+(action==='on'?'aanzetten':'uitzetten')+'?'))return;
 }
 busy=true;tell('Toestellen controleren…');
 try{
  if(action==='devices'){
   devices=await window.houseDevices55.list();
   message=devices.length?'Kies een toestel uit de lijst.':'Geen geschikte toestellen gevonden. Voeg eerst een lamp of slimme stekker toe in de app.'
  }else if(d){
   d.on=null;
   const val=action==='read'?await window.houseDevices55.read(d.id):await window.houseDevices55.set(d.id,action==='on');
   d.on=typeof val==='boolean'?val:null;message='Stand van '+d.name+' · '+status(p)
  }
 }catch(e){if(d)d.on=null;message=e.message||'Geen bevestiging van het toestel.'}
 finally{busy=false;render()}
}
function addFloor(f){remember();model.floors.push(f);changeFloor(f);mode='plan';tab='floor';update('Je kunt de naam en volgorde wijzigen.')}
function act(a){
 const [k,v]=a.split(':'),f=F(),r=R(),p=P();
 if(busy)return tell('Even wachten tot deze bewerking klaar is.');
 if(k==='close'){dlg.close();return}
 if(preview){
  if(k==='reject'){preview=null;message='Voorstel geannuleerd.';render()}
  else if(k==='accept'){const q=preview;preview=null;addFloor(q)}
  return
 }
 if(k==='undo'&&undo.length){model=JSON.parse(undo.pop());focusRoom(R()||F().rooms[0]);return update('Laatste wijziging ongedaan gemaakt.')}
 if(k==='devices'||k==='read'||k==='on'||k==='off')return smart(k);
 placement=k==='center'?placement:'';message='';
 if(k==='mode')mode=v;
 else if(k==='select')changeFloor(model.floors.find(z=>z.id===v));
 else if(k==='room'&&v){if(r?.id===v&&tab==='edit')return;focusRoom(f.rooms.find(z=>z.id===v))}
 else if(k==='point')focusRoom(r,v);
 else if(k==='back'||k==='room'){focusRoom(r||f.rooms[0])}
 else if(['floor','edit','photos'].includes(k)){tab=k;if(tab==='edit')mode='plan'}
 else if(k==='higher'||k==='lower'){
  const i=model.floors.indexOf(f),j=i+(k==='higher'?1:-1);
  if(!model.floors[j])return;
  remember();model.floors.splice(i,1);model.floors.splice(j,0,f);return update()
 }else if(k==='floor+'){
  if(model.floors.length>=10)return tell('Maximaal tien verdiepingen.');
  return addFloor(floor('Verdieping '+(model.floors.length+1)))
 }else if(k==='room+'){
  const a=free(f);if(!a||f.rooms.length>=32)return tell('Maak eerst ruimte vrij of voeg een verdieping toe.');
  remember();const q=room('Kamer '+(f.rooms.length+1),a.x,a.y,a.w,a.h);
  f.rooms.push(q);focusRoom(q);mode='plan';tab='edit';return update('Kamer toegevoegd. Kies een naam en pas de afmetingen aan.')
 }else if(k==='photo'){
  if(v==='scan'&&model.floors.length>=10)return tell('Maximaal tien verdiepingen.');
  const el=$('#pic');el.value='';el.dataset.key=v;el.click();return
 }else if(k==='remove'){
  remember();if(v==='facade')delete model.facade;else if(v==='room')delete r.photo;else delete f.plan;return update()
 }else if(k==='add'){mode='plan';placement=v}
 else if(k==='center'&&placement){
  for(const x of [.5,.2,.8,.35,.65,.1,.9])for(const y of [.5,.2,.8,.35,.65,.1,.9])if(!r.points.some(w=>Math.hypot(w.x-x,w.y-y)<.09))return place(x,y)
  return tell('Tik op een plaats in de kamer.')
 }else if(k==='kit'&&!r.points.length){remember();r.points=room('',0,0,1,1,true).points;return update('Versleep de zes punten naar hun plaats.')}
 else if(k==='preview'){remember();p.preview=!p.preview;mode='solo';return update('Alleen een lichtsimulatie in het model.')}
 else if(k==='deleteFloor'&&model.floors.length>1){
  if(!confirm('Verdieping '+f.name+' en alle kamers uit het ontwerp verwijderen?'))return;
  remember();model.floors=model.floors.filter(z=>z!==f);changeFloor(model.floors[0]);return update()
 }else if(k==='deleteRoom'){
  if(!confirm('Kamer '+r.name+' en de punten uit het ontwerp verwijderen?'))return;
  remember();f.rooms=f.rooms.filter(z=>z!==r);focusRoom(f.rooms[0]);return update()
 }else if(k==='deletePoint'){
  remember();r.points=r.points.filter(z=>z!==p);focusRoom(r);return update()
 }
 render()
}
dlg.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el&&!el.disabled)act(el.dataset.act)});
dlg.addEventListener('close',()=>{if(dlg.open)return;clearView();dlg.replaceChildren();drag=null;preview=null;devices=[]});
dlg.addEventListener('cancel',e=>{if(busy)e.preventDefault()});
let loading;
window.openHouseEditor55=async()=>{
 if(dlg.open)return;
 if(!loading)loading=storage().then(saved=>{
  if(saved){model=JSON.parse(saved);stamp('Lokaal bewaard')}
  else{model=presets||sample();stamp('Voorbeeld');message='Pas het voorbeeld aan. De maten en punten zijn schattingen.'}
 }).catch(()=>{model=presets||sample();stamp('Opslag niet beschikbaar');message='Deze sessie blijft enkel in het geheugen.'});
 await loading;
 if(dlg.open)return;
 tab='room';selected='';placement='';dlg.showModal();render()
}
})();
