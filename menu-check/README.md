# 메뉴 퀄리티 셀프점검 (menu-check)

made by J.G · bhc 가맹교육팀

- 주소: https://bhc-menu-check.netlify.app (Netlify, 폰에 '메뉴점검'으로 설치) · https://jgpower1.github.io/menu-check/ (같은 화면)
- 기준: '메뉴별 퀄리티 CHECK' 매뉴얼(2026.10) 13개 메뉴 GOOD/Not Good 사진과 조치 문구
- AI 판정: `netlify/functions/judge.mjs` (`/api/judge`). Netlify AI Gateway로 Claude Haiku(빠른 판정) · Sonnet(꼼꼼한 판정)을 부른다. 1분에 20번(IP별) 제한.
  GitHub Pages 쪽 화면은 Netlify 함수를 불러 쓴다(함수가 jgpower1.github.io만 허용).
- 기록: '메뉴 퀄리티 셀프점검 기록' 구글 시트 전용 Apps Script(`index.html`의 `SHEET.endpoint`). 교육게임·매출기록·QCS 시트와 별개.
- 사진을 바꾸면 `sw.js`의 `CACHE` 숫자를 올린다.
- 나중에 교육게임 앱에 넣을 때: `hub/games.json`에 '메뉴 퀄리티 체크' 종류와 이 폴더(`menu-check/`)를 더하고, `</body>` 앞에 `hub/link.js`를 넣는다.
