self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("stream.radioakeema.dpdns.org") || e.request.url.includes("google.com")) return;
  e.respondWith(fetch(e.request));
});






