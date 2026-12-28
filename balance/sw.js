// Version erhöhen, wenn index.html geändert wird (auch VERSION in index.html).
// Finanzen und Balance laufen im Rahmen und haben ihren eigenen Offline-Speicher.
const CACHE='alltag-v10';
const FILES=['./','index.html','manifest.json','wellen-180.png','wellen-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('alltag-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const netz=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r});
 netz.catch(()=>{});
 const alt=()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(m=>m||netz);
 e.respondWith(Promise.race([netz,new Promise(r=>setTimeout(r,3000,null))]).then(r=>r&&r.ok?r:alt()).catch(alt));
});
