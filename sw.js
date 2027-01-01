const C='sellin-v1.23',F=['./','manifest.webmanifest','xlsx.full.min.js','exceljs.min.js','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sellin-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// app files only: network first, cached copy when offline. Data requests (POST to the script) are never cached.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
