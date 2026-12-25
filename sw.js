// © 2026 Tielebier
// Damit die App am Becken auch ohne Netz startet: erst das Netz, sonst die gemerkte Seite.
const SPEICHER = 'losnummern-handy';
self.addEventListener('install', e => e.waitUntil(caches.open(SPEICHER).then(c => c.addAll(['./', './manifest.webmanifest', './icon-180.png', './icon-192.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(antwort => {
    if (antwort.ok) { const kopie = antwort.clone(); caches.open(SPEICHER).then(c => c.put(e.request, kopie)); }
    return antwort;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
