const CACHE_NAME = 'nabha-cache-v12';
const ASSETS = [
  './',
  './index.html',
  './login.html',
  './teacher.html',
  './styles.css',
  './js/app.js',
  './js/auth.js',
  './js/storage.js',
  './data/lessons.json',
  './manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
