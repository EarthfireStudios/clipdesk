/* keeps a copy of the app so it opens without internet. The version changes whenever any file does. */
const V='clip-desk-88f3546b75',FILES=['./','./mediabunny.min.mjs','./geist.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clip-desk-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(caches.open(V).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
