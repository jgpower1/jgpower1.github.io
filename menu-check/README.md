# 메뉴 퀄리티 셀프점검 (menu-check)

made by J.G · bhc 가맹교육팀

- 주소: https://jgpower1.github.io/menu-check/ (GitHub Pages, 무료. 폰에 '메뉴점검'으로 설치)
- 기준: '메뉴별 퀄리티 CHECK' 매뉴얼(2026.10) 13개 메뉴 GOOD/Not Good 사진과 조치 문구
- 이 주소에서는 비용이 드는 AI 서버를 쓰지 않는다. 내 사진을 기준 사진과 나란히 보며 항목별로 직접 체크한다.
  AI 판정은 같은 화면을 claude.ai 아티팩트로 열었을 때만 Claude로 한다(Netlify 크레딧 쓰지 않음).
- 기록: '메뉴 퀄리티 셀프점검 기록' 구글 시트 전용 Apps Script(`index.html`의 `SHEET.endpoint`). 교육게임·매출기록·QCS 시트와 별개.
- 사진을 바꾸면 `sw.js`의 `CACHE` 숫자를 올린다.
- 나중에 교육게임 앱에 넣을 때: `hub/games.json`에 '메뉴 퀄리티 체크' 종류와 이 폴더(`menu-check/`)를 더하고, `</body>` 앞에 `hub/link.js`를 넣는다.
