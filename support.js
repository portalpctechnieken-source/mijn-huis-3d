// Local, bounded diagnostics. Only these codes and fixed labels may enter a report.
(function support(product,version){
  'use strict';
  if(window.PortalLog)return;
  const labels={
    'APP-01':'Weergave of script gestopt','APP-02':'Opdracht kon niet afronden',
    'NET-01':'Server niet bereikbaar','P1-01':'Metergegevens onderbroken','HA-01':'Home Assistant gaf een fout',
    'CAM-01':'Video niet beschikbaar','CAM-02':'Camerafoto mislukt','BEL-01':'Belgeluid of belverbinding mislukt',
    'UPD-01':'Updatecontrole mislukt','SET-01':'Instellingen niet verwerkt','DATA-01':'Gegevens niet bewaard',
    'WEER-01':'Weer niet beschikbaar'
  };
  const platforms=['Android','Windows','macOS','Webapp','Eigen pc','Eigen tablet'];
  const topics=['Algemeen','Verbinding','P1-meter','Energie','Camera','Deurbel','Verwarming','Verlichting','Weer','Updates','Weergave','Overig'];
  if(!platforms.includes(product)||!['5.6.12','Eigen versie'].includes(version))return;
  const rows=[];
  let dialog,topic,preview,explain,status,send,chosen=[];
  function mark(code){
    if(typeof code!=='string'||!Object.prototype.hasOwnProperty.call(labels,code))return;
    const now=new Date(),ms=now.getTime();
    if(rows.some(row=>row.code===code&&ms-row.ms<60000&&ms>=row.ms))return;
    const pad=n=>String(n).padStart(2,'0');
    rows.push({ms,code,time:pad(now.getHours())+':'+pad(now.getMinutes())});
    if(rows.length>8)rows.shift();
  }
  function report(){
    const part=topics.includes(topic.value)?topic.value:topics[0];
    const records=chosen.length?chosen.map(item=>item.time+' '+item.code):['Geen foutcode geregistreerd'];
    return ['Mijn Huis 3D','Versie '+version,'Platform '+product,'Onderdeel '+part,'Foutlog',...records].join('\n');
  }
  function refresh(){
    if(!dialog)return;
    preview.value=report();
    explain.textContent=Array.from(new Set(chosen.map(r=>r.code))).map(code=>code+' · '+labels[code]).join('\n');
    dialog.querySelector('[data-erase]').disabled=!chosen.length;
    status.textContent='';
    if(product!=='Android')send.href='mailto:info@portalpc.be?subject='+encodeURIComponent('Mijn Huis 3D – ondersteuning')+'&body='+encodeURIComponent(report().replace(/\n/g,'\r\n'));
  }
  function reset(){
    rows.length=0;chosen=[];refresh();
  }
  function open(){
    if(!dialog||dialog.open)return;
    chosen=rows.slice();
    topic.selectedIndex=0;
    refresh();
    dialog.showModal();
    dialog.scrollTop=0;
    dialog.querySelector('[data-dismiss]').focus({preventScroll:true});
  }
  Object.defineProperty(window,'PortalLog',{value:Object.freeze({mark,reset,open,codes48:()=>rows.map(r=>r.code)})});
  window.addEventListener('error',()=>mark('APP-01'));
  window.addEventListener('unhandledrejection',()=>mark('APP-02'));
  window.addEventListener('huis-data',e=>{
    if(e.detail?.configured && e.detail?.stale)mark('P1-01');
  });
  async function android(action,text){
    const r=await window.Woning.request('/api/support/'+action,{method:'POST',body:JSON.stringify({body:text})});
    if(!r.ok||!(await r.json()).ok)throw new Error();
  }
  function init(){
    dialog=document.createElement('dialog');
    dialog.id='portalHelp';dialog.setAttribute('aria-labelledby','portalHelpTitle');
    dialog.innerHTML='<div class="ph-head"><div><small>Gebouwd door PortalPC</small><h2 id="portalHelpTitle">Fout melden</h2></div><button type="button" aria-label="Sluiten" data-dismiss>×</button></div>'+
      '<p>Kies waar het misging. Dit is de volledige tekst voor <strong>info@portalpc.be</strong>.</p>'+
      '<label>Onderdeel<select id="portalTopic"></select></label>'+
      '<div class="ph-row"><label for="portalPreview">Voorbeeld van je e-mail</label><button data-erase type="button">Log wissen</button></div>'+
      '<textarea readonly spellcheck="false" id="portalPreview" wrap="off"></textarea>'+
      '<div class="ph-notes"></div><p class="ph-info">De laatste 8 foutcodes blijven in het geheugen tot je de app sluit of opnieuw laadt. Geen beelden, adressen of wachtwoorden in de log.</p>'+
      '<div class="ph-actions">'+(product==='Android'?'<button type="button" data-email>E-mail opstellen</button>':'<a data-email>E-mail opstellen</a>')+
      '<button type="button" data-copy>Log kopiëren</button></div>'+
      '<p class="ph-info">Je verstuurt zelf vanuit je mailapp. Daarbij ziet PortalPC je e-mailadres en eventuele handtekening. Voeg geen toegangscodes toe.</p>'+
      '<p class="ph-info" role="status"></p>';
    document.body.append(dialog);
    const q=s=>dialog.querySelector(s);
    topic=q('select');preview=q('textarea');explain=q('.ph-notes');status=q('[role=status]');send=q('[data-email]');
    for(const text of topics)topic.add(new Option(text,text));
    topic.onchange=refresh;
    q('[data-dismiss]').onclick=()=>dialog.close();
    q('[data-erase]').onclick=()=>{reset();status.textContent='Foutlog gewist op dit toestel.'};
    dialog.addEventListener('close',()=>{preview.value='';chosen=[];send.removeAttribute('href');explain.textContent=''});
    send.onclick=async event=>{
      if(!event.isTrusted){event.preventDefault();return}
      status.textContent='Geen mailapp geopend? Kopieer de log en mail hem zelf naar info@portalpc.be.';
      if(product==='Android'){
        event.preventDefault();
        try{await android('email',report())}catch{status.textContent='Open je mailapp zelf en gebruik Log kopiëren.'}
      }
    };
    q('[data-copy]').onclick=async event=>{
      if(!event.isTrusted)return;
      try{
        if(product==='Android')await android('copy',report());
        else await navigator.clipboard.writeText(report());
        status.textContent='Log gekopieerd. Plak de tekst in een e-mail aan info@portalpc.be.';
      }catch{
        preview.focus();preview.select();preview.setSelectionRange(0,preview.value.length);
        status.textContent='De tekst is geselecteerd. Kies Kopiëren of gebruik Ctrl+C of ⌘C.';
      }
    };
    document.addEventListener('click',e=>{
      if(e.target.closest?.('[data-portal-support]')){e.preventDefault();open()}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})(document.currentScript.dataset.product,document.currentScript.dataset.version);
