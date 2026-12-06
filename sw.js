/* Service Worker do Ranking Zona Sul. Atualize CACHE_VERSION quando publicar alterações. */
const CACHE_VERSION = 'ranking-zs-v13';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './config.js',
  './logo.png',
  './logo-192.png',
  './logo-512.png',
  './fundo-ranking.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await Promise.all(
      APP_SHELL.map(async asset => {
        try {
          const resp = await fetch(asset, { cache: 'no-store' });
          if (resp && resp.ok) await cache.put(asset, resp);
        } catch (_) {}
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith('ranking-zs-') && key !== CACHE_VERSION)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Navegação e arquivos centrais (HTML, config.js, manifest, sw.js): network-first com fallback offline no cache.
  const isCoreFile =
    request.mode === 'navigate' ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/config.js') ||
    url.pathname.endsWith('/manifest.webmanifest') ||
    url.pathname.endsWith('/sw.js');

  if (isCoreFile) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      try {
        const response = await fetch(request, { cache: 'no-store' });
        if (response && response.ok) {
          const cacheKey = request.mode === 'navigate' ? './index.html' : request;
          cache.put(cacheKey, response.clone());
        }
        return response;
      } catch (_) {
        return (await caches.match(request)) || (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // Demais ativos locais (ícones, etc.): cache-first para uso offline imediato, atualizando em segundo plano.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await caches.match(request);
    const networkFetch = fetch(request)
      .then(response => {
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      })
      .catch(() => null);

    if (cached) {
      return cached;
    }
    const netResp = await networkFetch;
    return netResp || Response.error();
  })());
});
