const CACHE_NAME = "pagyx-offline-v4";

// Keep install precache tiny & iOS WebKit memory-safe
const PRECACHE_URLS = ["/", "/icon-192.png", "/icon.svg"];

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pagyx — Offline</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 20px; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .card { max-width: 420px; width: 100%; background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 28px; text-align: center; }
    h1 { font-size: 20px; margin: 0 0 10px; }
    p { font-size: 14px; color: #475569; line-height: 1.55; margin: 0 0 20px; }
    a { display: inline-block; background: #4f46e5; color: #fff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 11px 20px; border-radius: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>You&apos;re Offline</h1>
    <p>Connect to the internet once to open this tool page—after that, it stays cached on your device for offline use.</p>
    <a href="/">Back to Pagyx Home</a>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((u) =>
            fetch(u)
              .then((res) => (res.ok ? cache.put(u, res) : null))
              .catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Do NOT intercept Next.js RSC flight fetches — avoids iOS Safari reload loops
  if (
    url.searchParams.has("_rsc") ||
    event.request.headers.get("RSC") === "1"
  ) {
    return;
  }

  // Cache-first for immutable Next.js JS/CSS chunks & PDF worker
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/pdf.worker.min.mjs"
  ) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
            }
            return res;
          })
          .catch(() => new Response("", { status: 504, statusText: "Offline" }));
      })
    );
    return;
  }

  // Navigation requests: network-first, then cached page, then clean offline HTML
  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(url.pathname, clone));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(url.pathname);
          if (cached) return cached;
          return new Response(OFFLINE_FALLBACK_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        })
    );
  }
});
