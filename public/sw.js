const CACHE_NAME = "pagyx-offline-v3";

const PRECACHE_PAGES = [
  "/",
  "/support",
  "/templates",
  "/privacy-check",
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

const PRECACHE_ASSETS = [
  "/pdf.worker.min.mjs",
  "/icon.svg",
  "/icon-192.png",
  "/icon-512.png",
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
    <p>This specific tool page hasn&apos;t been cached on your device yet. Return to Pagyx Home to use your cached offline tools, or connect once to cache this page.</p>
    <a href="/">Open Pagyx Offline Home</a>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const discoveredChunks = new Set(PRECACHE_ASSETS);

      // Fetch and cache core pages + discover every Next.js JS/CSS chunk they need
      await Promise.allSettled(
        PRECACHE_PAGES.map(async (pageUrl) => {
          try {
            const res = await fetch(pageUrl, { cache: "reload" });
            if (!res.ok) return;
            const clone = res.clone();
            await cache.put(pageUrl, res);
            const html = await clone.text();
            const matches = html.match(/\/_next\/static\/[^"'\\s<>]+\.(?:js|css|woff2)/g);
            if (matches) {
              for (const m of matches) discoveredChunks.add(m);
            }
          } catch {
            // ignore individual failures
          }
        })
      );

      // Pre-cache all discovered JS/CSS chunks + pdf.worker.min.mjs
      await Promise.allSettled(
        Array.from(discoveredChunks).map(async (assetUrl) => {
          try {
            const res = await fetch(assetUrl);
            if (res.ok) await cache.put(assetUrl, res);
          } catch {
            // ignore
          }
        })
      );

      await self.skipWaiting();
    })()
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

  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname === "/pdf.worker.min.mjs" ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".svg") ||
    url.pathname.endsWith(".ico");

  // Cache-first for immutable static assets & PDF worker
  if (isStaticAsset) {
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

  // Network-first with guaranteed non-null cache fallback (Safari-safe)
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(async () => {
        const exact = await caches.match(event.request);
        if (exact) return exact;

        const isRsc =
          url.searchParams.has("_rsc") ||
          event.request.headers.get("RSC") === "1";

        if (!isRsc) {
          const loose = await caches.match(url.pathname);
          if (loose) return loose;
        }

        if (event.request.mode === "navigate") {
          const byPath = await caches.match(url.pathname);
          if (byPath) return byPath;
          return new Response(OFFLINE_FALLBACK_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        }

        return new Response("", { status: 503, statusText: "Offline" });
      })
  );
});
