// Service worker: makes the guide work offline (weak signal at the beach).
// Built into dist/sw.js by the integration in astro.config.mjs, which fills in VERSION and FILES.
// - Pages: network first (so guests get updates), cached copy when offline.
// - CSS/JS/fonts/photos: cache first (file names contain a content hash).
// - The guest's language is precached in full once the page tells us the language.
const VERSION = __VERSION__;
const FILES = __FILES__; // { core: [...], en: [...], de: [...], ... }
const CACHE = 'guide-' + VERSION;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.core)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('guide-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// The page posts { lang } after loading: cache every page in that language, a few at a time.
self.addEventListener('message', (e) => {
  const urls = FILES[e.data && e.data.lang];
  if (!urls) return;
  e.waitUntil(
    caches.open(CACHE).then(async (c) => {
      const todo = [];
      for (const u of urls) if (!(await c.match(u))) todo.push(u);
      for (let i = 0; i < todo.length; i += 6) {
        await Promise.all(todo.slice(i, i + 6).map((u) => c.add(u).catch(() => {})));
      }
    }),
  );
});

const timeout = (ms) => new Promise((_, reject) => setTimeout(reject, ms));

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      Promise.race([fetch(req), timeout(6000)])
        .then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(async () => {
          const c = await caches.open(CACHE);
          const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
          const lang = (path.match(/^\/(en|de|da|es)\//) || [])[1] || 'en';
          return (await c.match(path)) || (await c.match('/' + lang + '/')) || fetch(req);
        }),
    );
    return;
  }

  e.respondWith(
    caches.open(CACHE).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      const refresh = () => fetch(req).then((res) => { if (res.ok && res.type === 'basic') c.put(req, res.clone()); return res; });
      if (!hit) return refresh();
      // Hashed build files never change; everything else is refreshed in the background.
      if (!url.pathname.startsWith('/_astro/')) refresh().catch(() => {});
      return hit;
    }),
  );
});
