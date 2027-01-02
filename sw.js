/* ONDA Film Service Worker — offline cache (ondafilm-v25)
 * v7: Network-first for HTML/navigation (so updates appear IMMEDIATELY, never stuck on stale cache).
 *     Removes ignoreSearch:true so cache-busting query strings always fetch fresh.
 * - Only handles same-origin GET requests (GitHub Pages).
 * - Clean activation: skipWaiting + delete every older cache + clients.claim.
 * - Offline: serves the cached app when network fails.
 * - Cross-origin font/CDN requests are left to the network (never cached).
 */
const CACHE_NAME = "ondafilm-v25";
/* v25: paywall copy only — the PRO Pack price/purchase wording now matches the free beta (no in-app payment yet);
 * no new assets to precache. v24: the opening intro video (./assets/onda-intro.mp4, ~916KB) is deliberately NOT precached so the first install stays
 * fast — the runtime fetch handler below downloads it on first play and keeps it in this cache for offline replays.
 * The 18KB real shutter sound is precached so the shutter works offline from the very first capture. */
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./privacy-policy.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./assets/shutter-real.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
      )
      .then(() => self.clients.claim())
  );
});

function offlineResponse() {
  return new Response("Offline — ONDA Film has not been cached on this device yet.", {
    status: 503,
    statusText: "Offline",
    headers: { "Content-Type": "text/plain; charset=utf-8" }
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isHtml =
    req.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html");

  if (isHtml) {
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", clone)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match("./index.html").then((cached) => cached || offlineResponse())
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.ok && res.type === "basic") {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => cached || offlineResponse());
        return cached || network;
      })
    )
  );
});
