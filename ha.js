// PortalPC scoped controller setup 3.2
// PortalPC selected media players 3.2
// Public browser client: no proxy, bundled credentials or persistent HA tokens.
const CLIENT=new URL('./',import.meta.url).href;
const FLOW='mijn-huis-3d:ha-flow';
const AGE=10*60*1000;
const ENTITY=/^(?:light|switch|climate|camera|sensor|binary_sensor|event|media_player)\.[a-z0-9_]+$/;
const ATTRS=['friendly_name','unit_of_measurement','device_class','state_class','current_temperature','temperature','min_temp','max_temp','target_temp_step','hvac_action','event_type','supported_features'];
const offline='Geen verbinding met Home Assistant.';
const invalid='Aanmelding ongeldig of verlopen. Meld je opnieuw aan in hetzelfde venster.';
const failed='Controleer HTTPS, het certificaat en de toegang vanuit deze webapp.';
const fail=message=>{throw new Error(message)};
const base64url=bytes=>btoa(String.fromCharCode(...bytes)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const random=()=>base64url(crypto.getRandomValues(new Uint8Array(32)));

function server(value){
  const text=typeof value==='string'?value.trim():'';
  if(!/^https:\/\/[^/?#@\s\\]+\/?$/i.test(text))fail('Vul alleen het HTTPS-adres van Home Assistant in, eventueel met poort.');
  let u;
  try{u=new URL(text)}catch{fail('Ongeldig Home Assistant-adres.')}
  if(!u.hostname||u.port==='0'||u.username||u.password||u.pathname!=='/')fail('Ongeldig Home Assistant-adres.');
  return u.origin;
}

async function request(url,form){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),16000);
  try{
    const response=await fetch(url,{...(form?{method:'POST',body:new URLSearchParams(form)}:{}),
      cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:ctrl.signal});
    if(!response.ok)fail(failed);
    if(url.endsWith('/auth/revoke')||form?.action==='revoke')return;
    if(form)return await response.json();
    if(Number(response.headers.get('content-length'))>6000000)fail(failed);
    const file=await response.blob();
    if(file.size>6000000)fail(failed);
    return await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(new Error(failed));
      reader.readAsDataURL(file);
    });
  }catch{fail(failed)}finally{clearTimeout(timer)}
}
async function revoke(s){
  if(!s?.refresh)return;
  try{await request(s.host+'/auth/revoke',{token:s.refresh})}
  catch{await request(s.host+'/auth/token',{action:'revoke',token:s.refresh})}
}
function validFlow(flow){
  return flow&&Number.isFinite(flow.start)&&Date.now()>=flow.start&&Date.now()-flow.start<AGE&&
    /^[rp]_[\w-]{43}$/.test(flow.state)&&/^[\w-]{43}$/.test(flow.verifier);
}
function row(item,session){
  if(typeof item?.entity_id!=='string'||!ENTITY.test(item.entity_id)||item.entity_id.length>255||typeof item.state!=='string')return null;
  const attributes={};
  for(const name of ATTRS){
    const value=item.attributes?.[name];
    if(typeof value==='string'||Number.isFinite(value))attributes[name]=value;
  }
  const clean={entity_id:item.entity_id,state:item.state,attributes};
  for(const name of ['last_changed','last_updated','last_reported']){
    if(typeof item[name]==='string'&&Number.isFinite(Date.parse(item[name])))clean[name]=item[name];
  }
  for(const field of [clean.entity_id,clean.state,...Object.values(attributes)]){
    if(typeof field==='string'&&[session.access,session.refresh].some(token=>token&&field.includes(token)))return null;
  }
  return clean;
}
function picture(url){
  if(typeof url!=='string'||url.length>8000040||!/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(url))
    fail('Geen ondersteund camerabeeld ontvangen.');
  const [type,data]=url.split(',');
  let bytes;
  try{bytes=atob(data.slice(0,20))}catch{fail('Ongeldig camerabeeld.')}
  if(data.length%4||!(type.includes('/jpeg')&&bytes.startsWith('\xff\xd8\xff')||
    type.includes('/png')&&bytes.startsWith('\x89PNG\r\n\x1a\n')||
    type.includes('/webp')&&bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP'))fail('Ongeldig camerabeeld.');
  return url;
}

export function createHA({onStatus,onStates}){
  let session=null,cancelPopup=null,run=0;
  const status=(state,message)=>onStatus({state,message,cameraScope:state==='online'?session?.cameraScope:''});
  function stop(){
    ++run;
    cancelPopup?.();
    const old=session;
    session=null;
    old?.pairing32?.abort();
    clearTimeout(old?.retry);
    old?.close?.();
    onStates([]);
    return old;
  }
  async function logout(){
    const old=stop();
    try{sessionStorage.removeItem(FLOW)}catch{}
    status('offline','Afgemeld.');
    try{await revoke(old)}catch{
      if(!session)status('error','Lokaal afgemeld. Trek de sessie ook in via je Home Assistant-profiel.');
    }
  }
  async function exchange(s,form){
    const token=await request(s.host+'/auth/token',{...form,client_id:CLIENT});
    if(typeof token.refresh_token==='string')s.refresh=token.refresh_token;
    if(session!==s){await revoke(s);return false}
    if(!s.refresh||typeof token.access_token!=='string'||!token.access_token)fail(invalid);
    s.access=token.access_token;
    s.expires=Date.now()+1000*(Number(token.expires_in)||1800);
    return true;
  }
  async function finish(flow,auth){
    if(!validFlow(flow)||flow.state!==auth.state||!auth.code||auth.error||typeof auth.code!=='string'||auth.code.length>1024){
      status('error',invalid);return false;
    }
    const s=session={host:server(flow.host),backoff:1200};
    status('connecting','Aanmelden bij Home Assistant…');
    try{
      if(!await exchange(s,{grant_type:'authorization_code',code:auth.code,code_verifier:flow.verifier}))return false;
      // Keep local camera preferences separate per home, without saving its URL.
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s.host));
      s.cameraScope=base64url(new Uint8Array(digest));
      if(session!==s)return false;
      connect(s);return true;
    }catch{
      if(session===s){stop();status('error','Aanmelden mislukt. '+failed)}
      return false;
    }
  }

  async function login(httpsUrl){
    const host=server(httpsUrl);
    if(session)fail('Meld eerst de huidige woning af.');
    cancelPopup?.();
    const job=++run;
    // In a standalone web app keep this view alive where Safari allows it.
    // Open synchronously during the tap. The remote site gets no opener.
    let popup=null;
    if((navigator.standalone||window.matchMedia?.('(display-mode: standalone)').matches)&&typeof BroadcastChannel==='function'){
      try{popup=window.open('about:blank','_blank');if(popup)popup.opener=null}catch{popup=null}
    }
    try{
      const flow={host,start:Date.now(),state:(popup?'p_':'r_')+random(),verifier:random()};
      const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(flow.verifier));
      if(job!==run){popup?.close();return}
      const url=new URL('/auth/authorize',host);
      url.search=new URLSearchParams({client_id:CLIENT,redirect_uri:CLIENT,state:flow.state,
        code_challenge_method:'S256',code_challenge:base64url(new Uint8Array(digest))});
      status('connecting','Meld je aan op je eigen Home Assistant.');
      if(popup){
        try{
          const channel=new BroadcastChannel(FLOW+flow.state);
          const timer=setTimeout(()=>{cancelPopup?.();status('error',invalid)},AGE);
          cancelPopup=()=>{clearTimeout(timer);channel.close();cancelPopup=null;try{popup.close()}catch{}};
          channel.onmessage=({data})=>{
            if(job!==run||data?.state!==flow.state)return;
            cancelPopup?.();void finish(flow,data);
          };
          popup.location.replace(url.href);
          return;
        }catch{
          cancelPopup?.();try{popup.close()}catch{}
          flow.state='r_'+random();
          url.searchParams.set('state',flow.state);
        }
      }
      // Only a short-lived PKCE transaction survives this same-tab round trip.
      sessionStorage.setItem(FLOW,JSON.stringify(flow));
      location.assign(url.href);
    }catch{
      cancelPopup?.();try{popup?.close();sessionStorage.removeItem(FLOW)}catch{}
      status('error','Start de aanmelding opnieuw in Safari. Sta tijdelijke websitegegevens toe.');
    }
  }
  async function resume(){
    const params=new URLSearchParams(location.search);
    let flow;
    try{
      flow=JSON.parse(sessionStorage.getItem(FLOW));
      if(flow&&!validFlow(flow))sessionStorage.removeItem(FLOW);
    }catch{}
    if(!['code','error','state'].some(k=>params.has(k)))return false;
    history.replaceState(null,'',CLIENT);
    const auth={code:params.get('code'),state:params.get('state'),error:params.get('error')};
    if(flow?.state===auth.state){try{sessionStorage.removeItem(FLOW)}catch{status('error',invalid);return false}}
    if(session||params.getAll('state').length!==1||params.getAll('code').length!==1||auth.error||!auth.code){
      status('error',invalid);return false;
    }
    if(/^p_[\w-]{43}$/.test(auth.state)&&typeof BroadcastChannel==='function'){
      const channel=new BroadcastChannel(FLOW+auth.state);
      channel.postMessage(auth);channel.close();
      status('offline','Ga terug naar Mijn Huis 3D. Lukt het niet? Open de app in Safari en meld daar opnieuw aan.');
      return false;
    }
    if(!validFlow(flow)||auth.state!==flow.state){status('error',invalid);return false}
    try{flow.host=server(flow.host)}catch{status('error',invalid);return false}
    return finish(flow,auth);
  }

  async function connect(s){
    if(session!==s)return;
    let ws;
    try{
      if(s.expires<Date.now()+30000&&!await exchange(s,{grant_type:'refresh_token',refresh_token:s.refresh}))return;
      ws=new WebSocket('wss://'+new URL(s.host).host+'/api/websocket');
    }catch{
      if(session===s){stop();status('error','Verbinding mislukt. Meld je opnieuw aan.')}
      return;
    }
    const states=new Map(),pending=new Map();
    let seq=0,subscription,heartbeat,closed=false,ready=false,authSent=false;
    const timeout=setTimeout(disconnect,20000);
    function disconnect(){
      if(closed)return;
      closed=true;clearTimeout(timeout);clearInterval(heartbeat);
      for(const task of pending.values()){clearTimeout(task.timer);task.reject(new Error(offline))}
      pending.clear();ws.close();
      if(session!==s)return;
      s.pairing32?.abort();
      s.api=null;onStates([]);
      status('connecting','Verbinding verbroken. Opnieuw verbinden…');
      s.retry=setTimeout(()=>connect(s),s.backoff);
      s.backoff=Math.min(s.backoff*2,30000);
    }
    s.close=disconnect;
    const emit=()=>{if(!closed&&ready)onStates(Array.from(states.values()))};
    function command(type,fields={}){
      if(closed||ws.readyState!==1)return Promise.reject(new Error(offline));
      const id=++seq;
      return new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>{pending.delete(id);reject(new Error('Home Assistant antwoordt niet.'))},12000);
        pending.set(id,{resolve,reject,timer});
        try{ws.send(JSON.stringify({id,type,...fields}))}catch{disconnect()}
      });
    }
    function update(data){
      const id=data?.entity_id;
      if(typeof id!=='string'||!ENTITY.test(id))return;
      if(data.new_state===null)states.delete(id);
      else{
        const next=row(data.new_state,s);
        if(next?.entity_id!==id){states.delete(id);emit();return}
        states.set(id,next);
      }
      emit();
    }
    const queued=[];
    async function initialize(){
      const listening=command('subscribe_events',{event_type:'state_changed'});
      subscription=seq;
      await listening;
      const snapshot=await command('get_states');
      if(!Array.isArray(snapshot)||closed)return disconnect();
      for(const entry of snapshot){const item=row(entry,s);if(item)states.set(item.entity_id,item)}
      for(const event of queued)update(event);
      queued.length=0;ready=true;clearTimeout(timeout);s.backoff=1200;s.authRetried=false;
      s.api={states,command,refreshTools:()=>command('ping').then(emit,disconnect)};
      heartbeat=setInterval(()=>command('ping').then(emit,disconnect),10000);
      status('online','Verbonden met Home Assistant.');emit();
    }
    ws.onclose=ws.onerror=disconnect;
    ws.onmessage=event=>{
      if(closed||session!==s)return;
      let msg;
      try{msg=JSON.parse(event.data)}catch{return disconnect()}
      if(msg?.type==='auth_required'&&!authSent){
        authSent=true;ws.send(JSON.stringify({type:'auth',access_token:s.access}));
      }else if(msg?.type==='auth_invalid'){
        if(s.authRetried){stop();status('error',invalid);return}
        s.authRetried=true;s.expires=0;disconnect();
      }else if(msg?.type==='auth_ok'&&authSent&&!seq)initialize().catch(disconnect);
      else if(msg?.type==='event'&&msg.id===subscription&&msg.event?.event_type==='state_changed'){
        if(ready)update(msg.event.data);
        else queued.push(msg.event.data);
      }else if(msg?.type==='result'||msg?.type==='pong'){
        const task=pending.get(msg.id);
        if(!task)return;
        clearTimeout(task.timer);pending.delete(msg.id);
        if(msg.success===true||msg.type==='pong')task.resolve(msg.result);
        else task.reject(new Error('Home Assistant kon de opdracht niet uitvoeren.'));
      }
    };
  }
  function entity(id,domains){
    const s=session,api=s?.api;
    if(!api)fail(offline);
    const item=api.states.get(id);
    if(!item||!domains.includes(id.split('.')[0])||item.state==='unavailable')fail('Dit apparaat is niet beschikbaar.');
    return {s,item,send:api.command};
  }
  // The host entered by the user is a JSON field for Home Assistant only.
  // Never send a web request directly to the controller, or follow a redirect.
  async function pairIP32(kind,ip,expectedScope){
    const handler=kind==='niko'?'niko_home_control':kind==='ipb'?'ipbuilding':null;
    if(!handler)return 'manual';
    if(typeof ip!=='string'||ip.length>15||!/^[0-9]{1,3}(?:\.[0-9]{1,3}){3}$/.test(ip))return 'failed';
    const parts=ip.split('.').map(Number),[a,b,,d]=parts;
    if(parts.join('.')!==ip||parts.some(n=>n>255)||d===0||d===255||
       !(a===10||a===172&&b>=16&&b<=31||a===192&&b===168))return 'failed';
    const s=session,api=s?.api;
    if(!api||s.pairing32||!expectedScope||s.cameraScope!==expectedScope||document.hidden)return 'failed';
    const abort=s.pairing32=new AbortController();
    const leave=()=>abort.abort();
    const hide=()=>{if(document.hidden)leave()};
    const timer=setTimeout(leave,35000);
    window.addEventListener('pagehide',leave);
    document.addEventListener('visibilitychange',hide);
    const valid=()=>!abort.signal.aborted&&!document.hidden&&s===session&&s.api===api&&s.cameraScope===expectedScope;
    const matches=(value)=>value?.handler===handler&&
      (value.domain===undefined||value.domain===handler)&&
      typeof value.flow_id==='string'&&/^[a-f0-9]{32}$/.test(value.flow_id);
    async function post(suffix,data){
      if(!valid()||!s.access||s.host!==server(s.host)||s.expires<=Date.now())return null;
      const url=s.host+'/api/config/config_entries/flow'+suffix;
      const reply=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',
        redirect:'error',referrerPolicy:'no-referrer',signal:abort.signal,
        headers:{Authorization:'Bearer '+s.access,'Content-Type':'application/json'},
        body:JSON.stringify(data)});
      if(!valid()||reply.redirected||reply.url!==url)return null;
      if([401,403,404].includes(reply.status))return 'manual';
      if(!reply.ok||!/^application\/json(?:\s*;|$)/i.test(reply.headers.get('content-type')||'')||
         Number(reply.headers.get('content-length'))>65536)return null;
      const body=await reply.text();
      if(body.length>65536||!valid())return null;
      const obj=JSON.parse(body);
      return obj&&typeof obj==='object'&&!Array.isArray(obj)?obj:null;
    }
    try{
      const user=await api.command('auth/current_user');
      if(!valid())return 'failed';
      if(user?.is_admin!==true)return 'manual';
      if(s.expires<Date.now()+45000){
        if(!await exchange(s,{grant_type:'refresh_token',refresh_token:s.refresh})||!valid())return 'failed';
      }
      const form=await post('',{handler});
      if(!valid())return 'failed';
      if(form==='manual')return 'manual';
      if(!matches(form))return 'failed';
      if(form.type==='abort')return form.reason==='already_configured'?'exists':'manual';
      if(form.type!=='form'||form.step_id!=='user'||(form.context&&form.context.source!=='user')||
         !Array.isArray(form.data_schema)||Object.keys(form.errors||{}).length)return 'manual';
      const fields=form.data_schema.map(field=>field?.name);
      const data=kind==='ipb'?{host:ip,port:30200}:{host:ip};
      if(fields.length!==Object.keys(data).length||!Object.keys(data).every(key=>fields.includes(key)))return 'manual';
      const done=await post('/'+form.flow_id,data);
      if(!valid())return 'failed';
      if(done==='manual')return 'manual';
      if(!matches(done)||done.flow_id!==form.flow_id)return 'failed';
      if(done.type==='abort')return done.reason==='already_configured'?'exists':'failed';
      if(done.type==='create_entry')return done.result?.domain===handler?'created':'failed';
      return done.type==='form'&&Object.keys(done.errors||{}).length?'failed':'manual';
    }catch{return 'failed'}
    finally{
      clearTimeout(timer);
      window.removeEventListener('pagehide',leave);
      document.removeEventListener('visibilitychange',hide);
      if(s.pairing32===abort)s.pairing32=null;
    }
  }
  async function setAudio(id,service){
    const {item,send}=entity(id,['media_player']);
    if(!['media_play','media_pause'].includes(service)||!item.state||item.state==='unknown')
      fail('Ongeldige opdracht of speler niet beschikbaar.');
    await send('call_service',{domain:'media_player',service,target:{entity_id:id}});
  }
  async function setPower(id,on){
    const {send}=entity(id,['light','switch']);
    if(typeof on!=='boolean')fail('Kies aan of uit.');
    await send('call_service',{domain:id.split('.')[0],service:on?'turn_on':'turn_off',target:{entity_id:id}});
  }
  async function setTemperature(id,temperature){
    const {item,send}=entity(id,['climate']);
    const {min_temp:min,max_temp:max,target_temp_step:step}=item.attributes;
    if(!Number.isFinite(temperature)||!Number.isFinite(min)||!Number.isFinite(max)||temperature<min||temperature>max)
      fail('Kies een temperatuur binnen de grenzen van je thermostaat.');
    if(Number.isFinite(step)&&step>0&&Math.abs((temperature-min)/step-Math.round((temperature-min)/step))>1e-6)
      fail('Kies een geldige temperatuurstap.');
    await send('call_service',{domain:'climate',service:'set_temperature',target:{entity_id:id},service_data:{temperature}});
  }
  async function stream(id){
    const {s,send}=entity(id,['camera']);
    const result=await send('camera/stream',{entity_id:id,format:'hls'});
    const url=result?.url;
    if(s!==session||typeof url!=='string'||!/^\/api\/hls\/[a-f0-9]+\/(?:master_)?playlist\.m3u8$/.test(
      url.startsWith(s.host+'/')?url.slice(s.host.length):url))fail('Geen geschikte HLS-stream voor deze camera.');
    return new URL(url,s.host).href;
  }
  async function thumbnail(id){
    const {s,send}=entity(id,['camera']);
    if(!s.noThumbnail){
      const image=await send('camera_thumbnail',{entity_id:id}).catch(()=>null);
      if(s!==session)fail(offline);
      if(image)return picture('data:'+image.content_type+';base64,'+image.content);
      s.noThumbnail=true;
    }
    // Recent HA versions use a short-lived signed camera_proxy path instead.
    const path='/api/camera_proxy/'+id;
    const result=await send('auth/sign_path',{path,expires:20});
    if(s!==session||typeof result?.path!=='string'||!result.path.startsWith(path+'?authSig=')||
       !/^[\w.-]+$/.test(result.path.slice(path.length+9)))fail('Geen geldig camerabeeld.');
    const data=await request(s.host+result.path);
    if(s!==session)fail(offline);
    return picture(data);
  }
  return {login,resume,logout,pairIP32,setPower,setAudio,setTemperature,stream,thumbnail,refreshTools:()=>session?.api?.refreshTools()};
}
