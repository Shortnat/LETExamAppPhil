// Keeps the app working offline. Online, the newest files always win.
const C='let-review-75',F=['./','index.html','app.js?v=75','questions.json','access.json','photo.jpg','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// After an update, open pages that still show the old version reload once by themselves.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(x=>x.startsWith('let-review-')&&x!==C);
  await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
  if(old.length)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
