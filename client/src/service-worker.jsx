// Cache-Version
const CACHE_NAME = 'my-pwa-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.css',
  '/app.jsx',
  '/assets/icons/logoplants.png',
  '/manifest.json'
  // Füge hier weitere Ressourcen hinzu
];

self.addEventListener('install', (event) => {
  // Cachen der Dateien bei der Installation des Service Workers
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  // Interzeptiere Netzwerk-Anfragen und bediene sie aus dem Cache
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Gibt die gecachte Version zurück oder führt den Netzwerkrequest aus
        return response || fetch(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  // Alte Caches löschen
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

  