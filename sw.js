'use strict';

// Keeps the app working offline. Always tries the network first so updates show up straight away.
const CACHE = 'minecraft-build-helper-v2';
const FILES = [
  './', 'index.html', 'styles.css', 'blocks.js', 'tips-data.js', 'icons.js', 'images.js', 'tips.js', 'palettes.js',
  'inspiration.js', 'view3d.js', 'planner.js', 'block-planner.js', 'checklist.js', 'setup.js', 'tour.js',
  'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/pixelify-sans-latin-600-normal.woff2', 'fonts/pixelify-sans-latin-700-normal.woff2',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(fetch(req)
    .then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
      return res;
    })
    .catch(() => caches.match(req, { ignoreSearch: true })));
});
