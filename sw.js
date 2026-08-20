const VERSION = "baba-catalogue-v1";
const CORE_CACHE = `${VERSION}-core`;
const PAGE_CACHE = `${VERSION}-pages`;

const CORE_ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "data.js",
  "manifest.json",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png"
];

// Precache all low-res thumbnails (small, used in category jump-strips)
for (let i = 1; i <= 28; i++) {
  CORE_ASSETS.push(`assets/thumbs/page-${String(i).padStart(2, "0")}.jpg`);
}
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("baba-catalogue-") && k !== CORE_CACHE && k !== PAGE_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Full-resolution catalogue pages & product photos: cache-first, populate on demand
  if (url.pathname.includes("/assets/pages/") || url.pathname.includes("/assets/products/")) {
    event.respondWith(
      caches.open(PAGE_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          }).catch(() => cached);
        })
      )
    );
    return;
  }

  // App shell + everything else: cache-first, fall back to network, update cache
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res.ok && url.origin === location.origin) {
            caches.open(CORE_CACHE).then((cache) => cache.put(req, res.clone()));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
