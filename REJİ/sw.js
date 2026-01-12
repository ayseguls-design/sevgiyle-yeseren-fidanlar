const cacheName = 'fidanlar-v2'; // Versiyonu güncelledik ki tarayıcı yenilensin
const assets = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './audio/intro.mp3',
  './audio/gormeden-sevmek.mp3',
  './audio/sevgili-okulumuz.mp3',
  './audio/canim-ailem.mp3',
  './audio/soz-veriyoruz.mp3',
  './audio/camlica-isabet.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});