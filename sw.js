/* Service worker: install as an app + offline use.
   - App shell (pages, CSS, JS, icons): served from cache at once, refreshed in the background
     (a new deploy shows up on the next visit).
   - data/ (lessons, daily content): network first so the nightly content appears immediately;
     the cached copy is used when offline. Any day you have opened once works offline.
   Bump VERSION when the SHELL list changes (e.g. a new page is added). */
const VERSION = 'v5';
const SHELL = 'toeic-shell-' + VERSION;
const DATA = 'toeic-data';
const SHELL_FILES = [
  './', 'index.html', 'today.html', 'vocab.html', 'grammar.html', 'reading.html', 'practice.html', 'stories.html', 'review.html',
  'daily-writing.html', 'speaking.html', 'writing.html', 'test.html',
  'assets/style.css', 'assets/app.js', 'assets/daily.js', 'assets/lookup.js', 'assets/vendor/qrcode.js',
  'manifest.json', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/favicon-32.png',
  'assets/icons/apple-touch-icon.png'
];
const DATA_FILES = [
  'data/vocab.js', 'data/grammar.js', 'data/reading.js', 'data/writing.js', 'data/plan.js',
  'data/practice/index.js', 'data/stories/index.js', 'data/dwriting/index.js', 'data/speaking/index.js', 'data/review/index.js'
];

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([
    caches.open(SHELL).then(c => c.addAll(SHELL_FILES)),
    caches.open(DATA).then(c => c.addAll(DATA_FILES))
  ]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== DATA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;   // e.g. the dictionary API
  e.respondWith(url.pathname.includes('/data/') ? networkFirst(req) : staleWhileRevalidate(req, e));
});

async function networkFirst(req) {
  const cache = await caches.open(DATA);
  try {
    // a slow network falls back to the cached copy after 6 s
    const res = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000))]);
    if (res.ok) { cache.put(req, res.clone()); return res; }
    return (await cache.match(req, { ignoreSearch: true })) || res;
  } catch (err) {
    return (await cache.match(req, { ignoreSearch: true })) || Response.error();
  }
}

async function staleWhileRevalidate(req, e) {
  const cache = await caches.open(SHELL);
  const cached = await cache.match(req, { ignoreSearch: true });
  const fresh = fetch(req).then(res => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  }).catch(() => null);
  e.waitUntil(fresh);   // keep the worker alive until the background refresh is stored
  if (cached) return cached;
  return (await fresh) || (req.mode === 'navigate' && await cache.match('index.html')) || Response.error();
}
