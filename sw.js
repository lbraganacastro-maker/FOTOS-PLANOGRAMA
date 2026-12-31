// Guarda la app en el celular para que abra sin señal (en tienda).
// Al publicar una versión nueva, cambia el número de VERSION.
const VERSION = 'fotos-gs1-v10';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const ZXING = 'https://unpkg.com/@zxing/library@0.20.0/umd/index.min.js';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;                       // lo que se sube a Sheets nunca se guarda aquí
  const url = new URL(req.url);
  if (url.origin === location.origin || req.url === ZXING) {
    // primero la red (para tener siempre la versión nueva); sin señal, lo guardado
    e.respondWith(fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copia = r.clone(); caches.open(VERSION).then(c => c.put(req, copia)); }
      return r;
    }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  }
});
