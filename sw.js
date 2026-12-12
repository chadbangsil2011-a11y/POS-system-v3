// Offline app shell. Firestore handles its own offline data, so its traffic is never intercepted.
const CACHE = 'cooler-pos-v2';
const SHELL = ['./', 'index.html', 'firebase-config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  const ok = u.origin === location.origin || /(^|\.)gstatic\.com$/.test(u.hostname) || u.hostname === 'fonts.googleapis.com';
  if (r.method !== 'GET' || !ok) return;
  if (r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html') || u.pathname.endsWith('.js') && u.origin === location.origin) {
    // network first for the app itself so updates show immediately; fall back to cache offline
    e.respondWith(fetch(r, {cache: 'no-store'}).then(res => { const c2 = res.clone(); caches.open(CACHE).then(c => c.put(r, c2)); return res; }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
