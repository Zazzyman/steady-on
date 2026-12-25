/* Lets Steady On open without internet after the first full session.
   The page itself: newest copy first, saved copy if the internet is slow or off.
   Body tracking and fonts: fixed versions, so the saved copy is used once there is one.
   Camera video never passes through here. */
"use strict";
const PAGE = "steady-on-page-5", PARTS = "steady-on-parts-1";
const CORE = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const FIXED = [
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/",
  "https://storage.googleapis.com/mediapipe-models/pose_landmarker/",
  "https://fonts.googleapis.com/",
  "https://fonts.gstatic.com/",
];

self.addEventListener("install", e => e.waitUntil(caches.open(PAGE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("steady-on-") && k !== PAGE && k !== PARTS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== "GET") return;
  if (FIXED.some(f => request.url.startsWith(f))) e.respondWith(fixed(request));
  else if (url.origin === location.origin && request.url.startsWith(self.registration.scope)) e.respondWith(newest(e, url));
});

async function fixed(request) {
  const cache = await caches.open(PARTS), saved = await cache.match(request);
  if (saved) return saved;
  const fresh = await fetch(request);
  if (fresh.status === 200 || fresh.type === "opaque") cache.put(request, fresh.clone()).catch(() => {});
  return fresh;
}

async function newest(e, url) {
  const key = url.origin + url.pathname, cache = await caches.open(PAGE);
  const network = fetch(key, { cache: "no-cache" }).then(async r => { if (r.ok) await cache.put(key, r.clone()); return r; });
  e.waitUntil(network.catch(() => {}));
  const saved = await cache.match(key);
  if (!saved) return network;
  const slow = new Promise(r => setTimeout(r, 4000, saved));
  return Promise.race([network.catch(() => saved), slow]);
}
