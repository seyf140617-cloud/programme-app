const V = "khotwa-1.4.0";
self.addEventListener("install", (e) => e.waitUntil(caches.open(V).then((c) => c.addAll(["./", "manifest.webmanifest", "icon-180.png", "icon-512.png", "3d/viewer.js"])).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("khotwa-") && n !== V && n !== "khotwa-x3").map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === "navigate") { e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(V).then((x) => x.put("./", c)); return r; }).catch(() => caches.open(V).then((x) => x.match("./")))); return; }
  if (e.request.url.includes("/3d/data/")) { e.respondWith(caches.open("khotwa-x3").then((c) => c.match(e.request).then((h) => h || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })))); return; }
  e.respondWith(caches.open(V).then((c) => c.match(e.request)).then((h) => h || fetch(e.request)));
});
