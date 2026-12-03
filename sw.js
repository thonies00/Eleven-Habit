self.addEventListener('install', (e) => {
  e.waitUntil(caches.open('smart7-v8-svg-embedded').then((cache) => cache.addAll(['/', '/index.html', '/manifest.json', '/icon-192.png', '/icon-512.png', '/icon-maskable-512.png', '/apple-touch-icon.png'])));
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((response) => response || fetch(e.request)));
});
