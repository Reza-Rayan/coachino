const CACHE_NAME = 'coachino-static-v1';
const STATIC_ASSETS = [
    '/',
    '/manifest.webmanifest',
    '/logos/coachino-logo-light.svg',
    '/logos/coachino-logo-dark.svg',
    '/logos/coachino-icon-light.svg',
    '/logos/coachino-icon-dark.svg',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)),
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((oldKey) => caches.delete(oldKey)),
            ),
        ),
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Skip non-GET requests, API calls, and cross-origin requests
    if (
        request.method !== 'GET' ||
        url.origin !== self.location.origin ||
        url.pathname.startsWith('/api/')
    ) {
        return;
    }

    // Network-first for HTML navigation, Cache-first for static assets
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).catch(() => caches.match(request).then((res) => res || caches.match('/'))),
        );
        return;
    }

    if (
        url.pathname.startsWith('/_next/static/') ||
        url.pathname.startsWith('/logos/') ||
        url.pathname.startsWith('/icons/') ||
        url.pathname.startsWith('/fonts/')
    ) {
        event.respondWith(
            caches.match(request).then(
                (cached) =>
                    cached ||
                    fetch(request).then((networkResponse) => {
                        if (networkResponse.ok) {
                            const cloned = networkResponse.clone();
                            caches.open(CACHE_NAME).then((cache) => cache.put(request, cloned));
                        }
                        return networkResponse;
                    }),
            ),
        );
    }
});