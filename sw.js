/* AwaisGames service worker — offline fallback only.
   Strategy: cache the self-contained offline games page on install, then
   for page navigations try the network first and fall back to the cached
   offline page when the network fails. Everything else passes straight
   through to the network untouched, so normal browsing is never affected. */
"use strict";

const CACHE = "awaisgames-offline-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll([OFFLINE_URL, "/"]))
      .then(() => self.skipWaiting())
      .catch(() => { /* if precaching fails, the worker still activates harmlessly */ })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  /* Only page navigations get the offline treatment. All other requests
     (scripts, styles, images, game files, cross-origin) are left alone. */
  if (req.mode !== "navigate") return;
  event.respondWith(
    fetch(req).catch(() =>
      caches.match(OFFLINE_URL, { ignoreSearch: true })
        .then(hit => hit || Response.error())
    )
  );
});
