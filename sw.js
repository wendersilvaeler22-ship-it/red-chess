const C='redchess-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "https://cdnjs.cloudflare.com/ajax/libs/chess.js/0.10.3/chess.min.js"])))});
// usa a rede quando houver (pega atualizações) e o cache quando estiver offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(e.request,copia))}return r}).catch(()=>caches.match(e.request)))});
