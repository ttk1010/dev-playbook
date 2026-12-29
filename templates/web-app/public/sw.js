// つながるときは常に最新を取り、つながらないときだけ前回のものを使う。
// github.io では複数のアプリが同じドメインを共有するので、キャッシュ名に置き場所を入れて混ざらないようにする。
const CACHE = `app:${self.registration.scope}`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(["./", "./manifest.webmanifest", "./icon-180.png"]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE);
        const hit =
          (await cache.match(request)) ?? (request.mode === "navigate" && (await cache.match("./")));
        return hit || Response.error();
      }),
  );
});
