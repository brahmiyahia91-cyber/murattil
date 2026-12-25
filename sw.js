/* version 5869c7c6cd */
const SHELL='murattil-shell',AUDIO='murattil-audio',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable.png", "apple-touch-icon.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function audio(req){const c=await caches.open(AUDIO),hit=await c.match(req);if(hit)return hit;
 const res=await fetch(req,{cache:'no-cache'});
 if(res.ok){await c.put(req,res.clone());const u=new URL(req.url);for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)await c.delete(k)}}
 return res}
/* the page comes from the network first, so corrections reach everyone; the saved copy is the fallback */
async function shell(req){const c=await caches.open(SHELL),key=req.mode==='navigate'?'./':req;
 const net=fetch(req.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
 const late=new Promise(ok=>setTimeout(ok,4000));
 try{const r=await Promise.race([net,late]);if(r&&r.ok)return r}catch{}
 return await c.match(key,{ignoreSearch:true})||net}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(/\/au\/[^/]+\.js$/.test(u.pathname)?audio(e.request):shell(e.request))});
