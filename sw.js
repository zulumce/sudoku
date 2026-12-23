// Offline cache for the Sudoku PWA.
// Bump VERSION whenever you change any file, so phones pick up the update.
const VERSION = 'sudoku-v61';
const ASSETS = [
  './',
  './index.html',
  './fonts.css',
  './firebase.js',
  './firebase-config.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first, fall back to the network, and keep the cache fresh.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // The Firebase settings file is fetched fresh when online, so edits to it take effect straight away.
  if (new URL(req.url).pathname.endsWith('firebase-config.js')) {
    // Wait at most 3 seconds for the network, then use the saved copy.
    const net = fetch(req).then(res => { if (res.ok) { const c = res.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return res; });
    const slow = new Promise(r => setTimeout(r, 3000)).then(() => caches.match(req)).then(c => c || net);
    event.respondWith(Promise.race([net, slow]).catch(() => caches.match(req)));
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const network = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached || caches.match('./index.html'));
      return cached || network;
    })
  );
});

// Push notifications (sent by the push server, push-worker.js).
// If the game is open on screen, it shows the news itself, so no phone alert is needed.
self.addEventListener('push', event => {
  let d = {};
  try { d = event.data ? event.data.json() : {}; } catch (e) {}
  const m = d.data || d;
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
    const open = wins.find(w => w.focused);
    // iPhone and iPad switch alerts off for good if a message arrives without showing one, so there it's always shown.
    const apple = /iPhone|iPad|Macintosh/.test(self.navigator.userAgent) && !/Chrome|Firefox/.test(self.navigator.userAgent);
    if (open) { open.postMessage({ type: 'refresh-social' }); if (!apple) return; }
    return self.registration.showNotification(m.title || 'Sudoku', {
      body: m.body || '', icon: 'icon-192.png', badge: 'badge.png', tag: m.tag || undefined, data: { url: m.url || './?open=friends' } });
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './?open=friends';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
    for (const w of wins) { if ('focus' in w) { w.postMessage({ type: 'open-friends' }); return w.focus(); } }
    return self.clients.openWindow(url);
  }));
});
