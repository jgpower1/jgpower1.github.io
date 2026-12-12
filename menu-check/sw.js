/* 메뉴점검은 https://bhc-menu-quality.github.io/ 로 옮겼다. 예전 주소에 남은 서비스 워커를 스스로 지운다. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(self.registration.unregister()
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => cs.forEach(c => { try { c.navigate(c.url); } catch (err) {} })));
});
