const CACHE_NAME = 'english-space-v334';
const APP_SHELL = ['./art/breakfast.png','./data/vocabulary/base.js','./scripts/word-model.js','./data/bank.js','./data/bank34.js','./data/lessons/revision34.js','./data/lessons/theory331.js','./scripts/theory331.js','./styles/theory331.css','./scripts/bank.js','./scripts/stats.js','./scripts/new.js','./styles/new.css','./styles/update332.css','./styles/space.css','./scripts/space.js','./scripts/illustrations.js','./scripts/awards.js',
  "./scripts/lex.js","./styles/lex.css",
  './', './index.html','./data/vocabulary/lexicon.js','./scripts/lookup.js','./styles/lookup.css','./scripts/vocab.js','./styles/vocab.css','./scripts/practice.js','./styles/practice.css','./styles/course.css','./styles/phone.css','./scripts/phone.js', './manifest.webmanifest',
  './art/paper.png','./art/study.png','./styles/app-shell.css','./scripts/app-shell.js','./data/practice-blocks.js','./data/route.js','./scripts/route.js','./scripts/studio.js','./styles/main.css', './scripts/app.js', './scripts/assessment.js', './data/lessons/units.js',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    await self.clients.claim();
    for(const key of await caches.keys())if(key.startsWith('english-space-')&&key!==CACHE_NAME)await caches.delete(key);
  })());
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
