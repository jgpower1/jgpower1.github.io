/* 여권관리(관리자 앱) — 홈 화면 앱용 서비스 워커  made by J.G
   화면은 항상 최신을 먼저 받는다. 기록 서버 · 사진 요청은 건드리지 않는다. 파일을 바꾸면 CACHE 숫자를 올려 주세요. */
const CACHE = 'pp-admin-v17';
const CORE = ['./', './manifest.json?v=8', '../passport/core.js?v=10', '../passport/core.css?v=3', './icons/admin-192.png', './icons/admin-512.png', './icons/admin-maskable-512.png', './icons/admin-apple-180.png', './icons/admin-32.png',
  '../passport/assets/emblem-gold.png', '../passport/assets/script.png', '../passport/assets/ink.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pp-admin-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    if (!u.pathname.startsWith('/passport-admin/')) return;
    e.respondWith(fetch(new Request(r.url, { cache: 'no-cache', credentials: 'same-origin' })).then(res => res.redirected ? fetch(r) : res).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./', cp)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  if (!u.pathname.startsWith('/passport-admin/') && !u.pathname.startsWith('/passport/core.') && !u.pathname.startsWith('/passport/assets/')) return;
  if (u.pathname.endsWith('/manifest.json') || u.pathname.includes('/icons/')) {
    e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r)));
    return;
  }
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => m);
    return m || net;
  }));
});
