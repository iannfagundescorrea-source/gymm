// GYMM PWA: cache offline do próprio app (sem servidor externo)
const C='gymm-pwa-5.0',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;if(new URL(q.url).origin!=location.origin)return;
e.respondWith(caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>{const n=fetch(q).then(x=>{if(x&&x.ok)c.put(q,x.clone());return x}).catch(()=>null);return r||n.then(x=>x||(q.mode=='navigate'?c.match('index.html'):Response.error()))})))});
