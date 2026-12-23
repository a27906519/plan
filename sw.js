const C='plan-v2',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plan-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// 先用手機裡的版本，有網路時在背景更新，下次打開就是新版
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.searchParams.has('t'))return;
 e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true}),n=fetch(u.pathname+u.search,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(u.pathname,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
