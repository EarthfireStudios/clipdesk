/* keeps a copy of the app so it opens without internet. The version changes whenever any file does. */
const V='clip-desk-618b115348',FILES=['./','./mediabunny.min.mjs','./geist.woff2','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('clip-desk-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin||q.url.includes('?fresh='))return;
  const saved=()=>caches.open(V).then(c=>c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true}));
  if(q.mode!=='navigate')return e.respondWith(saved().then(r=>r||fetch(q)));
  /* opening the app: the newest version if the internet answers quickly, otherwise the saved copy */
  const live=fetch(q.url,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject());
  e.respondWith(Promise.race([live,new Promise((_,no)=>setTimeout(no,2500))]).catch(()=>saved().then(r=>r||live)))});
