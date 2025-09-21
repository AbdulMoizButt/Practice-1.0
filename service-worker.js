const CACHE_NAME = "earnings-calculator-v1";
const ASSETS = [
  "index.html",
  "manifest.json"
  // Add icons here too if you include them
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});