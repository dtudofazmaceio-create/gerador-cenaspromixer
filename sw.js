// guarda o programa no aparelho para abrir sem internet; com internet, busca a versao nova
const C='palcopronto-2c61bc4c28',A=['./','manifest.webmanifest','favicon.ico','icones/icone-192.png','icones/icone-512.png','icones/icone-256.png','icones/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('palcopronto-')&&k!==C&&k!=='palcopronto-fontes').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')));return}
  if(u.origin===location.origin){e.respondWith(caches.match(q).then(r=>r||fetch(q)));return}
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const k=n.clone();caches.open('palcopronto-fontes').then(c=>c.put(q,k));return n})))});
