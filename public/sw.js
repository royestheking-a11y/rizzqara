const CACHE_NAME = 'rizqara-offline-cache-v1';
const PRE_CACHE_ASSETS = [
  '/',
  '/index.html',
  '/rizqara.png',
  '/favicon/site.webmanifest',
  '/favicon/favicon-96x96.png',
  '/favicon/apple-touch-icon.png'
];

// Install Service Worker and cache essential pages/assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Pre-caching core assets...');
      return cache.addAll(PRE_CACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate and clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Intercept requests and serve from cache/network dynamically
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Skip non-GET and non-HTTP/HTTPS requests (like browser extension calls)
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // SPA Navigation fallback: If it's a page navigation request (e.g., /chat, /mail)
  if (request.mode === 'navigate' || (request.headers.get('accept') && request.headers.get('accept').includes('text/html'))) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // If successful network response, clone and update in cache
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put('/index.html', responseClone);
          });
          return response;
        })
        .catch(() => {
          // If offline, serve the cached index.html (SPA shell)
          console.log('[Service Worker] Offline: Serving cached SPA shell (index.html)');
          return caches.match('/index.html');
        })
    );
    return;
  }

  // Cache-First strategy for static assets (JS, CSS, Images, Fonts, Icons)
  const isStaticAsset = 
    url.pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|webp|ico|woff|woff2|ttf|otf|json|webmanifest)$/) ||
    url.hostname.includes('cdn-icons-png.flaticon.com') ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com');

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          // Return cached response instantly
          return cachedResponse;
        }

        // Fetch from network, cache it for future use, and return
        return fetch(request)
          .then((networkResponse) => {
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic' && networkResponse.type !== 'cors') {
              return networkResponse;
            }
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseToCache);
            });
            return networkResponse;
          })
          .catch(() => {
            // Return placeholder or fail gracefully if completely offline
            return new Response('Asset not available offline', { status: 503, statusText: 'Offline' });
          });
      })
    );
    return;
  }

  // Network-First with Cache Fallback for all other standard fetches
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        // Cache the successful response
        if (networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          return new Response('Offline and not cached', { status: 503, statusText: 'Offline' });
        });
      })
  );
});
