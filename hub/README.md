# bhc 교육 게임 — 게임 목록(허브)

주소: https://jgpower1.github.io/ (made by J.G)

모든 교육 게임을 한 앱에서 종류별로 골라 할 수 있게 모아 둔 첫 화면이에요.
폰에 설치하면 앱 하나(아이콘 'bhc 교육게임')로 모든 게임이 열려요.

## 새 게임 넣는 법 (3단계)

1. 게임을 새 폴더에 올려요. 예: `sauce1/index.html`
2. 게임 HTML의 `</body>` 바로 앞에 한 줄을 넣어요.
   ```html
   <script src="../hub/link.js?v=20261204" defer></script>
   ```
   - 게임 목록에서 들어오면 첫 화면 오른쪽 위에 '🏠 게임 목록' 버튼이 생겨요.
   - 게임을 끝내면 끝 화면에 명예의 전당(TOP 10)이 나와요(hub/rank.js). 끝 화면에 `#end .e-stats` · `#sheet .m-btns`가 없으면 자리에 `data-hub-rank`를 달아 주세요.
   - `hub/link.js` · `hub/rank.js`를 고치면 모든 게임의 `?v=` 숫자를 올려 주세요(예전 저장본 대신 새 파일을 받게).
   - 게임마다 있는 설치 버튼 · 설치 안내는 숨겨져요(설치는 허브 앱 하나로).
   - 첫 화면은 `#title.show`(3D 게임), `#scr-title`(버거)로 찾아요. 다른 모양이면 첫 화면 요소에 `data-hub-title`을 달아 주세요.
3. `hub/games.json`의 `games`에 한 줄을 더하고, 그림(900×415, JPG)을 `hub/img/`에 넣어요.
   ```json
   { "id": "sauce1", "cat": "chicken", "title": "소스 마스터", "ver": "1",
     "url": "sauce1/", "img": "hub/img/sauce1.jpg",
     "desc": "한 줄 설명", "tags": ["3D 조리", "8단계"],
     "record": { "type": "3d", "key": "bhc3d_sauce1_best" } }
   ```
   - 새 종류(예: 사이드 메뉴)는 `categories`에 `{ "id", "name", "icon", "desc" }`를 더하면 위쪽 종류 버튼이 자동으로 생겨요.
   - 같은 게임의 새 버전은 그 줄의 `url` · `ver` · `img`만 바꿔요(목록에는 최신 버전만).
   - `record.type`: `3d`(알싹킹 · 뿌링클 방식 `{pt, grade}`), `burger`(버거 방식 `{bestPt, unlocked}`), `qcs`(QCS점검: 받은 OK도장 수 — 지금 QCS점검은 따로 설치되는 앱이라 https://bhc-qcs.github.io/ 에 있어 기록은 안 보여요). 없으면 지워도 돼요.

## 잠시 빼 둔 카드 되살리기

`hub/games.json`의 `paused`에 있는 카드는 목록에 나오지 않아요. 카드 묶음을 `games`로 옮기면 종류 버튼까지 다시 나와요.
- QCS점검: 2026-12-24부터 잠시 뺐어요(나중에 이 앱에 합칠 예정). 되살릴 때 `index.html` · `manifest.webmanifest`의 설명 문구에도 QCS점검을 다시 넣어요. 따로 쓰는 QCS점검 앱(https://bhc-qcs.github.io/)과 `qcs/` 이동 페이지는 그대로예요.

## 파일

- `/index.html` 게임 목록 화면 · `/manifest.webmanifest` 앱 정보 · `/sw.js` 서비스 워커(허브 파일만 저장, 게임 요청은 건드리지 않음)
- `/hub/games.json` 게임 목록 · `/hub/link.js` 게임 ↔ 목록 연결 · `/hub/img/` 카드 그림 · `/hub/icons/` 앱 아이콘
- 그림이나 아이콘을 바꾸면 `/sw.js`의 `CACHE` 이름 숫자를 올려 주세요(예: `bhc-hub-v2`).
