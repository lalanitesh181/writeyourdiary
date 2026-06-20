const CACHE_NAME = 'diary-v1';
const urlsToCache = [
  '/',
  '/diary4.html',
  '/manifest.json',
  // Add icon files when you have them:
  // '/icon-192.png',
  // '/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting(); // Activate immediately
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim()); // Take control immediately
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached or fetch from network
        return response || fetch(event.request);
      })
      .catch(() => {
        // Offline fallback if needed
        return caches.match('/diary4.html');
      })
  );
});