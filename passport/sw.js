/* 조리 수료 여권(교육생 앱) — 홈 화면 앱용 서비스 워커  made by J.G
   화면은 항상 최신을 먼저 받고, 신호가 안 잡힐 때는 저장해 둔 화면으로 연다.
   기록 서버(구글) · 사진(드라이브) 요청은 건드리지 않는다. 파일을 바꾸면 CACHE 숫자를 올려 주세요. */
const CACHE = 'pp-trainee-v15';
const CORE = ['./', './manifest.json?v=8', './core.js?v=10', './core.css?v=3', './icons/app-192.png', './icons/app-512.png', './icons/app-maskable-512.png', './icons/app-apple-180.png', './icons/app-32.png',
  './assets/emblem.png', './assets/emblem-gold.png', './assets/script.png', './assets/ink.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pp-trainee-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || !u.pathname.startsWith('/passport/')) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(new Request(r.url, { cache: 'no-cache', credentials: 'same-origin' })).then(res => res.redirected ? fetch(r) : res).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./', cp)); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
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
