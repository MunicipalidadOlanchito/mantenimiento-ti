// Guarda solo la portada (página, íconos y lector de QR). Los datos siempre vienen del sistema.
// Al cambiar algo de la portada, suba VERSION.
var VERSION = 'mt-1.0.2';
var ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/apple-touch-icon.png', 'js/jsQR.min.js'];

self.addEventListener('install', function(e) {
  e.waitUntil(caches.open(VERSION).then(function(c) { return c.addAll(ARCHIVOS); }).then(function() { return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(ks) { return Promise.all(ks.filter(function(k) { return k !== VERSION; }).map(function(k) { return caches.delete(k); })); }).then(function() { return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request).then(function(r) { return r || fetch(e.request); }));
});
