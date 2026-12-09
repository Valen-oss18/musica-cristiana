const CACHE = "musica-v1";
const ARCHIVOS = ["./", "index.html", "manifest.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(clients.claim());
});

self.addEventListener("fetch", e => {
  if (e.request.url.endsWith(".mp3")) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
