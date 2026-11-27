const CACHE_NAME = 'dukasmart-shell-v1';
const APP_SHELL = [
  './index.html',
  './styles.css',
  './script.js',
  './manifest.webmanifest',
  './assets/icons/duka-smart-logo-1024.png',
  './assets/icons/duka-smart-icon-192.png',
  './assets/icons/duka-smart-icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(
        APP_SHELL.map((path) => new URL(path, self.registration.scope).href)
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((name) => name.startsWith('dukasmart-shell-') && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const requestUrl = new URL(request.url);
  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME)
      .then((cache) => cache.match(request).then((cachedResponse) => cachedResponse || fetch(request)))
      .catch(async () => {
        if (request.mode === 'navigate') {
          const indexUrl = new URL('./index.html', self.registration.scope).href;
          const cache = await caches.open(CACHE_NAME);
          const offlinePage = await cache.match(indexUrl);
          if (offlinePage) {
            return offlinePage;
          }
        }
        throw new Error(`DukaSmart offline request failed: ${request.url}`);
      })
  );
});
