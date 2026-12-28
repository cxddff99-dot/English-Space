const CACHE_NAME = 'english-space-v300';
const APP_SHELL = ['./styles/space.css','./scripts/space.js','./art/evening.webp', './art/badge2.webp', './art/proud.webp', './art/pen.webp', './art/badge6.webp', './art/badge8.webp', './art/badge5.webp', './art/morning.webp', './art/badge3.webp', './art/badge0.webp', './art/badge4.webp', './art/writing.webp', './art/badge1.webp', './art/badge7.webp', './art/reading.webp',
  "./scripts/lex.js","./styles/lex.css","./avatars/lex.svg",
  './', './index.html','./data/vocabulary/lexicon.js','./scripts/lookup.js','./styles/lookup.css','./scripts/vocab.js','./styles/vocab.css','./scripts/practice.js','./styles/practice.css','./styles/course.css','./styles/phone.css','./scripts/phone.js', './manifest.webmanifest',
  './art/paper.png','./art/study.png','./styles/app-shell.css','./scripts/app-shell.js','./data/practice-blocks.js','./data/route.js','./scripts/route.js','./scripts/studio.js','./styles/main.css', './scripts/app.js', './scripts/assessment.js', './data/lessons/units.js',
  './avatars/cat-01.png', './avatars/cat-02.png', './avatars/cat-03.png', './avatars/cat-04.png', './avatars/cat-05.png', './avatars/cat-06.png',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL.map(url=>new Request(url,{cache:'reload'})))));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('english-space-') && key !== CACHE_NAME).map(key => caches.delete(key))
  )));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE_NAME).then(cache => cache.match(event.request)).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (response && response.status === 200 && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => event.request.mode === 'navigate' ? caches.open(CACHE_NAME).then(cache => cache.match('./index.html')) : Response.error());
  }));
});
