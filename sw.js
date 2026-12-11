// Guarda o app no aparelho para abrir sem internet.
const C='apneia-v1';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const net=fetch(r).then(async res=>{if(res&&(res.ok||res.type==='opaque')){const c=await caches.open(C);await c.put(r,res.clone())}return res}).catch(()=>null);
  e.waitUntil(net.then(()=>{}));
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||net.then(res=>res||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
