const CACHE_NAME = "portfolio-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js",
  "/PHOTO.jpg",
  "/image1.png",

  // external resources
  "https://unicons.iconscout.com/release/v4.0.8/css/line.css",
  "https://unpkg.com/typed.js@2.0.16/dist/typed.umd.js",
  "https://unpkg.com/scrollreveal"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
