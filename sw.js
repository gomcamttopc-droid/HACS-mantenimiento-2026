self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('hacs-cache-v1').then(cache => {
      return cache.addAll(['./','./index.html','./styles.css','./app.js','./logo.png']);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});
