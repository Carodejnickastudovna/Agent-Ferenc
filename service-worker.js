const CACHE_NAME = "od-erziky-davidovi-v1";
const APP_SHELL = ["./","./index.html","./manifest.webmanifest","./assets/bundle-01.js","./assets/bundle-02.js","./assets/bundle-03.js","./assets/bundle-04.js","./assets/bundle-05.js","./assets/bundle-06.js","./assets/bundle-07.js","./assets/bundle-08.js","./assets/bundle-09.js","./assets/bundle-10.js","./assets/bundle-11.js","./assets/bundle-12.js","./assets/bundle-13.js","./assets/bundle-14.js","./assets/bundle-15.js","./assets/bundle-16.js","./assets/bundle-17.js","./assets/bundle-18.js","./assets/bundle-19.js","./assets/bundle-20.js","./assets/bundle-21.js","./assets/bundle-22.js","./assets/bundle-23.js","./assets/bundle-24.js","./assets/bundle-25.js","./assets/bundle-26.js","./assets/bundle-27.js","./assets/bundle-28.js","./assets/bundle-29.js","./assets/style-0.webp","./assets/style-1.webp","./assets/style-2.webp","./assets/style-3.webp","./assets/style-4.ttf","./assets/style-5.webp"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(response => {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
      return response;
    }).catch(() => caches.match(request).then(hit => hit || caches.match("./index.html"))));
    return;
  }
  event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {
    if (response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  })));
});
