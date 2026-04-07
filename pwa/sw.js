const CACHE_NAME = 'lapo-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/pwa/manifest.json',
  '/images/icon-192.png',
  '/images/icon-512.png',
  '/images/logo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
