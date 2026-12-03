self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(clients.claim()); });
self.addEventListener("fetch", (e) => {
  if (e.request.url.includes("stream.radioakeema.dpdns.org") || e.request.url.includes("trycloudflare.com") || e.request.url.includes("google.com")) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});