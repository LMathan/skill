// SkillForge Technologies — Service Worker for 3D & Static Asset Caching
const CACHE_STATIC = "skillforge-static-v1";
const CACHE_3D = "skillforge-3d-v1";
const CACHE_IMAGES = "skillforge-images-v1";
const ALL_CACHES = [CACHE_STATIC, CACHE_3D, CACHE_IMAGES];

const STATIC_EXT_RE = /\.(js|css|woff2?|ttf|eot)(\?.*)?$/i;
const MODEL_3D_EXT_RE = /\.(glb|gltf|bin|hdr|exr|wasm)(\?.*)?$/i;
const IMAGE_EXT_RE = /\.(png|jpe?g|webp|avif|svg|ico)(\?.*)?$/i;

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(Promise.resolve());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ALL_CACHES.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function getCacheName(url) {
  const { pathname } = url;
  if (
    MODEL_3D_EXT_RE.test(pathname) ||
    pathname.startsWith("/models/") ||
    pathname.startsWith("/draco/") ||
    pathname.startsWith("/sky/")
  ) {
    return CACHE_3D;
  }
  if (IMAGE_EXT_RE.test(pathname) || pathname.startsWith("/images/")) {
    return CACHE_IMAGES;
  }
  if (pathname.startsWith("/_next/static/") || STATIC_EXT_RE.test(pathname)) {
    return CACHE_STATIC;
  }
  return null;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never cache API routes, Next.js RSC/data requests, or non-http(s)
  if (
    !url.protocol.startsWith("http") ||
    url.pathname.startsWith("/api/") ||
    request.headers.get("RSC") === "1" ||
    url.searchParams.has("_rsc")
  ) {
    return;
  }

  const cacheName = getCacheName(url);
  if (!cacheName) return;

  // Cache-first for immutable 3D assets, images, and hashed static bundles
  event.respondWith(
    caches.open(cacheName).then((cache) =>
      cache.match(request).then((cached) => {
        if (cached) {
          return cached;
        }
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        });
      })
    )
  );
});
