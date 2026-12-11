/* QCS점검 — 홈 화면 앱용 서비스 워커
   화면(HTML)은 항상 최신을 먼저 받고, 신호가 안 잡히면 저장해 둔 화면으로 연다.
   이동 영상(.mp4)은 휴대폰이 부분 요청으로 받으므로 저장하지 않고 그대로 인터넷에서 받는다. */
const CACHE = 'qcs-check-v10';
const CORE = ['./', './manifest.json', './icons/icon-192.png?v=2', './icons/icon-512.png?v=2', './icons/icon-maskable-512.png?v=2', './icons/apple-touch-icon.png?v=2', './icons/favicon-32.png?v=2',
  './assets/cover.jpg', './assets/s1.jpg?v=2', './assets/s2.jpg?v=2', './assets/s3.jpg?v=2', './assets/s4.jpg?v=2', './assets/s5.jpg?v=2', './assets/s6.jpg?v=2', './assets/s7.jpg?v=2', './assets/s8.jpg?v=2', './assets/checklist.jpg', './assets/guideline.jpg', './assets/emblem.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('qcs-check-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.endsWith('.mp4')) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./', cp)); }
      return res;
    }).catch(() => caches.match('./')));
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
