/* Service worker for the installable web app.
   Caches only public pages and static assets. Never caches /api, /admin, or Next.js RSC payloads. */
const VERSION = "v1";
const STATIC = `static-${VERSION}`;
const PAGES = `pages-${VERSION}`;
const OFFLINE = "/offline.html";
const PRECACHE = [OFFLINE, "/icons/icon-192.png"];
const MAX_PAGES = 40;
const MAX_STATIC = 200;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== STATIC && k !== PAGES).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - max))) {
    await cache.delete(k);
  }
}

const isPublicPage = (path) =>
  path === "/" ||
  /^\/(hi|en)(\/|$)/.test(path) ||
  /^\/(about|journey|political-journey|public-life|bhagwant-nagar|e-card|ideals|media|development|contact)(\/|$)/.test(path);

const isStatic = (path) =>
  path.startsWith("/_next/static/") ||
  path.startsWith("/_next/image") ||
  path.startsWith("/icons/") ||
  path.startsWith("/images/") ||
  path.startsWith("/logo/") ||
  path.startsWith("/assets/") ||
  path === "/manifest.webmanifest" ||
  /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?)$/.test(path);

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname;
  if (path.startsWith("/api/") || path.startsWith("/admin")) return;
  if (url.searchParams.has("_rsc") || req.headers.get("RSC")) return;

  if (req.mode === "navigate") {
    if (!isPublicPage(path)) return;
    event.respondWith(page(req, path));
    return;
  }
  if (isStatic(path)) {
    event.respondWith(staticFile(req));
  }
});

async function page(req, path) {
  try {
    const res = await fetch(req);
    if (res.ok && res.type === "basic" && !res.redirected) {
      const copy = res.clone();
      caches.open(PAGES).then((c) => c.put(path, copy)).then(() => trim(PAGES, MAX_PAGES));
    }
    return res;
  } catch {
    return (await caches.match(path, { cacheName: PAGES })) || (await caches.match(OFFLINE)) || Response.error();
  }
}

async function staticFile(req) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(req);
  const update = fetch(req).then((res) => {
    if (res.ok && res.type === "basic") {
      cache.put(req, res.clone()).then(() => trim(STATIC, MAX_STATIC));
    }
    return res;
  });
  if (hit) {
    update.catch(() => {});
    return hit;
  }
  return update;
}
