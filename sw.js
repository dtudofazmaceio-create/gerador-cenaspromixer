// guarda o programa no aparelho para abrir sem internet; com internet, busca a versao nova
const C='palcopronto-e459c08af8',A=['./','manifest.webmanifest','favicon.ico','icone-192.png','icone-512.png','icone-256.png','palcopronto-ipad-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(a=>c.add(a).catch(()=>{})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('palcopronto-')&&k!==C&&k!=='palcopronto-fontes'&&k!=='palcopronto-leitor').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(q.mode==='navigate'&&/\/(rider|projeto)\.html$/.test(u.pathname)){e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(u.pathname,k))}return r}).catch(()=>caches.match(u.pathname)));return}
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r}).catch(()=>caches.match('./')));return}
  if(u.origin===location.origin){e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok&&/\/(ocr|pessoas-hd)/.test(u.pathname)){const k=n.clone();caches.open('palcopronto-leitor').then(c=>c.put(q,k))}return n})));return}
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const k=n.clone();caches.open('palcopronto-fontes').then(c=>c.put(q,k));return n})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>!/rider\.html/.test(c.url));return c?c.focus():self.clients.openWindow('./')}))});
