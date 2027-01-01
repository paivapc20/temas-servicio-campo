const CACHE = 'temas-campo-v2'; // suba el número al publicar cambios
const ARCHIVOS = ['./','index.html','styles.css','data.js','app.js','manifest.webmanifest',
  'icons/icon-192.png','icons/icon-512.png','icons/favicon-32.png','icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('temas-campo-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
// Primero la red (para ver cambios); sin conexión, la copia guardada
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
