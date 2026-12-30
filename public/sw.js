const CACHE_NAME = "pagyx-offline-v2";

const PRECACHE_URLS = [
  "/",
  "/support",
  "/templates",
  "/privacy-check",
  "/pdf.worker.min.mjs",
  "/icon.svg",
  "/icon-192.png",
  "/tools/merge-pdf",
  "/tools/split-pdf",
  "/tools/compress-pdf",
  "/tools/organize-pdf",
  "/tools/rotate-pdf",
  "/tools/crop-pdf",
  "/tools/redact-pdf",
  "/tools/sign-pdf",
  "/tools/edit-pdf",
  "/tools/protect-pdf",
  "/tools/unlock-pdf",
  "/tools/pdf-to-word",
  "/tools/pdf-to-image",
  "/tools/image-to-pdf",
  "/tools/compress-image",
  "/tools/strip-exif",
  "/tools/passport-photo-maker",
  "/tools/qr-generator",
  "/tools/password-generator",
];

const OFFLINE_FALLBACK_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pagyx — Offline Mode</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 20px; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .card { max-width: 440px; width: 100%; background: #fff; border: 1px solid #e2e8f0; border-radius: 24px; padding: 28px; box-shadow: 0 12px 32px rgba(15,23,42,0.06); text-align: center; }
    h1 { font-size: 20px; margin: 0 0 10px; }
    p { font-size: 14px; color: #475569; line-height: 1.55; margin: 0 0 20px; }
    a { display: inline-block; background: #4f46e5; color: #fff; text-decoration: none; font-weight: 700; font-size: 14px; padding: 11px 20px; border-radius: 12px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>You&apos;re Offline</h1>
    <p>This specific tool page hasn&apos;t been cached on your device yet. Return to Pagyx Home to use all your cached offline tools, or connect once to cache this page.</p>
    <a href="/">Open Pagyx Offline Home</a>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(url, { cache: "reload" })
              .then((res) => (res.ok ? cache.put(url, res) : null))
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

  // Never intercept Next.js RSC flight requests when offline — let browser fall back cleanly
  const isRsc =
    url.searchParams.has("_rsc") ||
    event.request.headers.get("RSC") === "1";

  // Cache-first for immutable Next.js static JS/CSS chunks (_next/static)
  if (url.pathname.startsWith("/_next/static/") || url.pathname === "/pdf.worker.min.mjs") {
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
          .catch(() => new Response("", { status: 503, statusText: "Offline" }));
      })
    );
    return;
  }

  // Network-first with guaranteed non-null cache fallback (prevents Safari null response crash)
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && !isRsc) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(async () => {
        const exact = await caches.match(event.request);
        if (exact) return exact;

        if (!isRsc) {
          const loose = await caches.match(event.request, { ignoreSearch: true });
          if (loose) return loose;
        }

        if (event.request.mode === "navigate") {
          const home = await caches.match("/");
          if (home) return home;
          return new Response(OFFLINE_FALLBACK_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        }

        return new Response("", { status: 503, statusText: "Offline" });
      })
  );
});
