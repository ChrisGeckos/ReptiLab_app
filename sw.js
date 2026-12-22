const V='reptilab-v4',BAR='reptilab-bar',FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==BAR).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const rete=r=>fetch(r).then(x=>{const c=x.clone();if(x.ok)caches.open(V).then(k=>k.put(r,c));return x}).catch(()=>caches.open(V).then(k=>k.match(r).then(x=>x||k.match('./index.html'))));
/* il manifest prende i colori del tema scelto nell'app: cosi' la barra di Android li segue */
async function manifest(r){const x=await rete(r);try{const b=await (await (await caches.open(BAR)).match('bar.json')).json(),m=await x.clone().json();m.theme_color=m.background_color=b.card;return new Response(JSON.stringify(m),{headers:{'Content-Type':'application/manifest+json'}})}catch(e){return x}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(u.pathname.endsWith('/manifest.webmanifest')?manifest(e.request):rete(e.request))});
