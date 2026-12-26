const N='app-ceb390da91',F=['./','app.css','app.js','manifest.webmanifest','mywpi-192.png','mywpi.webp'];
addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('app-')&&x!=N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.bin'))return;
 e.respondWith(caches.open(N).then(async c=>{const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;const n=await fetch(e.request);if(n.ok&&u.pathname.includes('/l/'))c.put(e.request,n.clone());return n}))});
