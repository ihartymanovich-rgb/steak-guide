const C='steak-v1796115459';
const FILES=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","photos/filet.jpg","photos/ribeye.jpg","photos/cowboy.jpg","photos/tomahawk.jpg","photos/strip.jpg","photos/porter.jpg","photos/picanha.jpg","photos/topsirloin.jpg","photos/tritip.jpg","photos/flatiron.jpg","photos/denver.jpg","photos/chuckroll.jpg","photos/shortrib.jpg","photos/skirt.jpg","photos/hanger.jpg","photos/flank.jpg","photos/tbone.jpg","photos/chateau.jpg","photos/bavette.jpg","photos/lv1.jpg","photos/lv2.jpg","photos/lv3.jpg","photos/lv5.jpg","fonts/Manrope-normal-cyrillic.woff2","fonts/Manrope-normal-latin.woff2","fonts/PlayfairDisplay-italic-cyrillic.woff2","fonts/PlayfairDisplay-italic-latin.woff2","fonts/PlayfairDisplay-normal-cyrillic.woff2","fonts/PlayfairDisplay-normal-latin.woff2"];
// установка: страницу и иконки берём свежими с сервера, неизменные фото и шрифты — из старого кэша (не качаем 3 МБ заново)
const IMM={test:f=>f.startsWith('photos/')||f.startsWith('fonts/')};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(async f=>{
  if(IMM.test(f)){const old=await caches.match(f);if(old){await c.put(f,old);return;}}
  const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw new Error(f);await c.put(f,r);}))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
// запуск всегда из кэша — мгновенно и без сети; новая версия приходит с новым sw.js и включается при следующем запуске
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.location.origin))return;
  if(req.mode==='navigate'){e.respondWith(caches.match('index.html').then(r=>r||fetch(req)).catch(()=>fetch(req)));return;}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(n=>{if(n.ok&&['.jpg','.png','.woff2'].some(x=>new URL(req.url).pathname.endsWith(x))){const cp=n.clone();caches.open(C).then(c=>c.put(req,cp));}return n;})));});
