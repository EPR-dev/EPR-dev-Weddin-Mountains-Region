const APP_CACHE = "ll-app-shell-v2";
const CONTENT_CACHE = "ll-content-v2";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/favicon.svg", "/health.json"];

function isMapTileUrl(url) {
  return /tile\.openstreetmap\.org|\/\d+\/\d+\/\d+\.(png|jpg|jpeg|webp)/i.test(url);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("ll-app-shell-") && key !== APP_CACHE)
          .map((key) => caches.delete(key)),
      ),
    ).then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  const urls = event.data && event.data.urls;
  if (!Array.isArray(urls)) {
    return;
  }
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) =>
      Promise.all(
        urls.map((url) =>
          fetch(url)
            .then((response) => {
              if (response.ok && !isMapTileUrl(url)) {
                return cache.put(url, response);
              }
              return undefined;
            })
            .catch(() => undefined),
        ),
      ),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") {
    return;
  }
  const url = request.url;
  if (isMapTileUrl(url)) {
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreVary: true }).then((cached) => {
      if (cached) {
        return cached;
      }
      return caches.match(new URL(url).pathname, { ignoreVary: true });
    }).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(request)
        .then((response) => {
          if (!response.ok || new URL(url).origin !== self.location.origin) {
            return response;
          }
          const copy = response.clone();
          const cacheName = url.includes("/offline/project-data.json")
            ? CONTENT_CACHE
            : APP_CACHE;
          caches.open(cacheName).then((cache) => cache.put(url, copy));
          return response;
        })
        .catch(() => {
          if (request.mode === "navigate") {
            return caches.match("/index.html", { ignoreVary: true });
          }
          return Response.error();
        });
    }),
  );
});
