const C = 'fffoglass-96701839f2';
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "fonts.css", "home.webp", "title.png", "glass.js", "glass.css", "p0.js", "p1.js", "i0.webp", "i1.webp", "i2.webp", "i3.webp", "i4.webp", "i5.webp", "i6.webp", "i7.webp", "i8.webp", "i9.webp", "i10.webp", "i11.webp", "i12.webp", "i13.webp", "data/fish.csv", "data/ponds.csv", "data/pond-coords.csv", "data/stamps.json", "data/params.json", "data/water.json", "data/data.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('fffoglass-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  // 資料檔先抓網路上最新的，沒訊號才用存下來的
  if (new URL(e.request.url).pathname.includes('/data/')) e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); } return r; }).catch(cached));
  else e.respondWith(cached().then(r => r || fetch(e.request)));
});
