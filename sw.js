const C='steak-v1796101525';
const FILES=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","photos/filet.jpg","photos/ribeye.jpg","photos/cowboy.jpg","photos/tomahawk.jpg","photos/strip.jpg","photos/porter.jpg","photos/picanha.jpg","photos/topsirloin.jpg","photos/tritip.jpg","photos/flatiron.jpg","photos/denver.jpg","photos/chuckroll.jpg","photos/shortrib.jpg","photos/skirt.jpg","photos/hanger.jpg","photos/flank.jpg","photos/tbone.jpg","photos/chateau.jpg","photos/bavette.jpg","photos/lv1.jpg","photos/lv2.jpg","photos/lv3.jpg","photos/lv5.jpg","fonts/Manrope-normal-cyrillic.woff2","fonts/Manrope-normal-latin.woff2","fonts/PlayfairDisplay-italic-cyrillic.woff2","fonts/PlayfairDisplay-italic-latin.woff2","fonts/PlayfairDisplay-normal-cyrillic.woff2","fonts/PlayfairDisplay-normal-latin.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
function fromNet(req){return new Promise((ok,no)=>{const t=setTimeout(no,2500);fetch(req,{cache:'no-store'}).then(r=>{clearTimeout(t);if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp));}ok(r);},e=>{clearTimeout(t);no(e);});});}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  if(req.mode==='navigate'||req.url.endsWith('.html')||req.url.endsWith('/')||/icon|manifest/.test(req.url)){
    e.respondWith(fromNet(req).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return;}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));});
