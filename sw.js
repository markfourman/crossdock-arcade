// Lets Crossdock open without internet. It always tries for the newest version first.
const NAME = "crossdock-838757f20e";
const KEEP = "crossdock-extras";   // themes and tunes the player has used: they stay when the game is updated
const EXTRA = /\/(skin-\w+\.webp|[\w-]+\.mp3)$/;
const FILES = ["./", "config.js", "manifest.webmanifest", "privacy.html", "icon-192.png", "icon-512.png", "skin-wood.webp", "start-bg.webp", "start-sign.webp"];
self.addEventListener("install", e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
const saveExtras = async () => { const to = await caches.open(KEEP); for (const n of await caches.keys()) if (n.startsWith("crossdock-") && n !== NAME && n !== KEEP) { const c = await caches.open(n); for (const r of await c.keys()) if (EXTRA.test(new URL(r.url).pathname) && !await to.match(r)) await to.put(r, await c.match(r)); } };
self.addEventListener("activate", e => e.waitUntil(saveExtras().catch(() => { }).then(() => caches.keys()).then(ks => Promise.all(ks.filter(k => k.startsWith("crossdock-") && k !== NAME && k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), base = new URL("./", self.location);
  if (e.request.method !== "GET" || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return;   // online play goes straight to the network
  const key = u.pathname.endsWith("/index.html") ? base.href : u.origin + u.pathname;
  e.respondWith((async () => {
    const cache = await caches.open(EXTRA.test(u.pathname) ? KEEP : NAME), saved = await cache.match(key);
    const live = fetch(e.request.mode === "navigate" ? new Request(key, { cache: "no-cache" }) : e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(cache.put(key, copy)); } return r; });
    if (!saved) return live;
    live.catch(() => { });
    return Promise.race([live.then(r => r.ok ? r : saved, () => saved), new Promise(ok => setTimeout(() => ok(saved), 3000))]);
  })());
});
