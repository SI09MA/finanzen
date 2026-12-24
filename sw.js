// Version erhöhen, wenn index.html geändert wird (auch VERSION in index.html)
const CACHE='finanzen-v48';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png','newsreader.woff2','figtree.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('finanzen-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Erst Netz, am Browser-Zwischenspeicher vorbei (damit Updates sofort ankommen), ohne Netz aus dem Speicher
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
