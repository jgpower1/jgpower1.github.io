// 이사함: 예전 매장현장체크리스트 저장 파일만 지우고 스스로 물러남 (교육게임 앱 것은 건드리지 않음)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^sv-checklist-/.test(k); }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.registration.unregister(); }));
});
