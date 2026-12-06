const CACHE='memolearn-v05';
const CORE=['./index.html','./style.css','./script.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const CHART='https://cdn.jsdelivr.net/npm/chart.js@4.4.9/dist/chart.umd.min.js';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(CORE);try{await c.add(new Request(CHART,{mode:'cors'}));}catch{}await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('memolearn-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(e.request.mode==='navigate'&&u.origin===self.location.origin){e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}if(u.href===CHART||CORE.some(p=>new URL(p,self.registration.scope).href===u.href)){e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;})());}});
