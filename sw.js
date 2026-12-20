/* Crescendo Pass Desk – keeps the app screens on the phone so it opens fast.
   Pass data always comes live from the Google Sheet. */
var CACHE = 'pass-desk-20261220182836';
var FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'lib/qrcode.js', 'lib/jsQR.js',
             'assets/logo.png', 'assets/c.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // never cache the Google Sheet calls
  // network first, so a new version on GitHub shows at once; cache when offline
  e.respondWith(fetch(e.request).then(function (r) {
    var copy = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
