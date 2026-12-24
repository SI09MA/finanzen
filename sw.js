// Version erhöhen, wenn index.html geändert wird (auch VERSION in index.html)
const CACHE='finanzen-v49';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png','newsreader.woff2','figtree.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('finanzen-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Erst Netz (damit Updates sofort ankommen). Ohne Netz, bei Serverfehler oder nach 3 Sekunden aus dem Speicher
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const netz=fetch(e.request,{cache:'no-cache'});
  e.waitUntil(netz.then(r=>{if(r.ok){const cp=r.clone();return caches.open(CACHE).then(c=>c.put(e.request,cp))}}).catch(()=>{}));
  const warten=new Promise(r=>setTimeout(r,3000,null));
  e.respondWith(Promise.race([netz.catch(()=>null),warten]).then(r=>r&&r.ok?r:
    caches.match(e.request,{ignoreSearch:true}).then(c=>c||(e.request.mode==='navigate'?caches.match('index.html'):null)).then(c=>c||r||netz)));
});
