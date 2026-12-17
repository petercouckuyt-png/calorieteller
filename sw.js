// Zorgt dat de app ook zonder internet opent. Verhoog VERSION bij elke aanpassing van de app.
const VERSION = 'calorieteller-21';
const FILES = ['./', './index.html', './voeding.js', './gerechten.js', './macros.js', './manifest.webmanifest', './icon-pco.svg', './icon-pco-180.png', './icon-pco-192.png', './icon-pco-512.png', './icon-pco-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // Open Food Facts: altijd online
  // eerst netwerk (zo krijg je updates), bij geen internet de bewaarde versie
  e.respondWith(
    // no-cache: altijd bij GitHub nagaan of er een nieuwe versie is (GitHub laat de browser anders 10 minuten een oude kopie gebruiken)
    fetch(e.request, { cache: 'no-cache' }).then(r => {
      const copy = r.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
