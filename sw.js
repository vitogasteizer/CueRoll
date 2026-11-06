// CueRoll service worker: აპის ფაილების და ბიბლიოთეკების ქეშირება ოფლაინ მუშაობისთვის.
const V = 'cueroll-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const LOCAL = ['lang/en.js', 'lang/es.js', 'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'vendor/mammoth.browser.min.js', 'vendor/jszip.min.js'];
const CDN = 'https://cdnjs.cloudflare.com/ajax/libs/';
const REMOTE = [CDN + 'pdf.js/3.11.174/pdf.min.js', CDN + 'pdf.js/3.11.174/pdf.worker.min.js',
  CDN + 'mammoth/1.6.0/mammoth.browser.min.js', CDN + 'jszip/3.10.1/jszip.min.js'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    await c.addAll(SHELL);
    // ბიბლიოთეკები: რაც მოიძებნება (vendor/ ან CDN), ის ინახება; ჩავარდნა არ აფერხებს ინსტალაციას
    await Promise.allSettled([...LOCAL.map(u => c.add(u)), ...REMOTE.map(u => c.add(new Request(u, { mode: 'cors' })))]);
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !REMOTE.includes(req.url)) return;
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) caches.open(V).then(c => c.put(req, r.clone()));
      return r;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }          // ქეშიდან მაშინვე, ფონზე განახლება
    const r = await net;
    if (r) return r;
    if (req.mode === 'navigate') return (await caches.match('index.html')) || Response.error();
    return Response.error();
  })());
});
