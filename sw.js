const CACHE_NAME = 'santa-dash-v1';
const FILES = [
  './',
  './index2.html',
  './manifest.json',
  './img/santa_claus.png',
  './img/casa.png',
  './img/alien.png',
  './img/regalo.png',
  './sounds/navidad.mp3',
  './sounds/orb.mp3',
  './sounds/classic_hurt.mp3',
  './sounds/sega-rally-15-game-over-yeah1.mp3'
];

self.addEventListener('install', e=>{
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES))
  );
});

self.addEventListener('fetch', e=>{
  e.respondWith(
    caches.match(e.request).then(res=> res || fetch(e.request))
  );
});
