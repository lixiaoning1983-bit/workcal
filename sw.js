const CACHE = "yf-dangan-v1300";
const SHELL = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./fix_patch.json"];

self.addEventListener("install", e => {
  // 逐个缓存，单个文件失败不拖垮整体安装，保证 SW 能注册成功（Chrome 安装 PWA 的前提）
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // never cache GitHub API calls
  if (url.hostname === "api.github.com") return;
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(resp => {
      // update cache with the fresh response for offline use
      if (resp && resp.status === 200 && (resp.type === "basic" || resp.type === "opaque")) {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return resp;
    }).catch(() => caches.match(e.request))
  );
});
