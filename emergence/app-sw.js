// The whole bundle must be available before installing this build. Keep the active
// worker alive until every previous game session has closed.
const prefix = "pelagia-emergence:" + self.registration.scope + ":";
const current = prefix + "4b96a2d9d5924ffa3ec9";
const scopeUrl = self.registration.scope;
const resources = new Set(["index.html", "index.icon.png", "index.apple-touch-icon.png", "crest-512.png", "manifest.webmanifest", "index.js", "index.wasm", "index.pck", "runtime.js", "ocean.wasm", "index.audio.position.worklet.js", "index.audio.worklet.js"].map(path => new URL(path, scopeUrl).href));
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(current);
    await cache.addAll([...resources].map(url => new Request(url, {cache: "reload"})));
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== current) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || event.request.headers.has("range")) return;
  const url = new URL(event.request.url);
  url.search = "";
  url.hash = "";
  if (url.href === scopeUrl) url.pathname += "index.html";
  if (!resources.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(current);
    const response = await cache.match(url.href);
    return response || fetch(event.request, {cache: "reload"});
  })());
});
