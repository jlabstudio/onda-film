/* ONDA Film Service Worker — offline cache (ondafilm-v3)
 * v3: 100% original physical mechanical foley — two-stage shutter sound per camera body, film-advance
 *     ratchet wind (ONDA M1, GOLD 800), INST SQ film-eject motor whir, machined-metal dial tick, watch-tick
 *     self-timer. Rendered into AudioBuffers at runtime: no oscillator beeps, no audio files.
 * v2: smooth GPU drawer drag + flick snap, leather live-camera viewfinder, flash/torch.
 * - Only handles same-origin GET requests (GitHub Pages).
 * - Cache-first with background refresh (stale-while-revalidate).
 * - Clean activation: skipWaiting + delete every older cache (ondafilm-v1, v2 …) + clients.claim
 *   so returning Chrome users get the v3 app on the very next load.
 * - Offline: serves the cached app; page navigations fall back to ./index.html.
 * - Cross-origin font/CDN requests are left to the network (never cached).
 */
const CACHE_NAME = "ondafilm-v3";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./privacy-policy.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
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

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req, { ignoreSearch: true }).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && res.ok && res.type === "basic") {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => {
            if (cached) return cached;
            if (req.mode === "navigate") {
              return cache.match("./index.html").then((fallback) => fallback || offlineResponse());
            }
            return offlineResponse();
          });
        return cached || network;
      })
    )
  );
});
