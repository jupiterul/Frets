
const CACHE_NAME = "frets-v1";

const FILES_TO_CACHE = [
    "/Frets/",
    "/Frets/index.html",
    "/Frets/style.css",
    "/Frets/script.js",
    "/Frets/manifest.json",
    "/Frets/assets/icon/f1.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(cachedResponse => {
            return cachedResponse || fetch(event.request);
        })
    );
});
