/* 큰맘을 PICK해줘! 서비스 워커 (made by J.G). 새 내용을 먼저 받고, 인터넷이 끊기면 저장본을 보여 줍니다. 이 폴더만 맡습니다. */
const CACHE='keunmam-pick-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','pick.css','pick.js','data.js','fonts/fonts.css','km.css'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('keunmam-pick-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/\.mp3$/.test(r.url))return;
  const net=()=>fetch(r).then(s=>{if(s.ok){const c=s.clone();caches.open(CACHE).then(h=>h.put(r,c))}return s});
  e.respondWith(/\/img\//.test(r.url)?caches.match(r).then(m=>m||net()):net().catch(()=>caches.match(r,{ignoreSearch:true})))});
