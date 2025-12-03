const CACHE_NAME = 'pappe-patati-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './icon-leaf-pink.png'
];

// Installazione: scarica i file nella cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Recupero: usa i file salvati se non c'è internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Se c'è nella cache, restituiscilo
        if (response) {
          return response;
        }
        // Altrimenti scaricalo da internet
        return fetch(event.request);
      })
  );
});

// Aggiornamento: cancella vecchie versioni della cache se cambi codice
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});