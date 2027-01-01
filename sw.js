// Cache only a versioned allowlist from this app's own directory.
const prefix='mh3d-apple-shell-',version=prefix+'5612-r1';
const base=new URL('./',self.location.href);
const index=new URL('index.html',base).href;
const urls=['index.html','app.js','tools.js','tools.css','routines.js','routines.css','media.js','media.css','support.js','support.css','bell.js','player.js','app.css','energy.js','energy.css','house.js','ha.js','manifest.webmanifest','house-day.png','icon-180.png','icon-192.png','icon-512.png','vendor/three.module.js','vendor/OrbitControls.js'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const shell=await caches.open(version);await shell.addAll(urls.map(url=>new Request(url,{cache:'reload',credentials:'omit'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==base.origin)return;
  const navigation=e.request.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html');
  if(!navigation&&!urls.includes(u.href))return;
  const key=navigation?index:u.href;
  e.respondWith((async()=>{
    const entry=await (await caches.open(version)).match(key);
    return entry||fetch(key,{credentials:'omit',referrerPolicy:'no-referrer'});
  })());
});
