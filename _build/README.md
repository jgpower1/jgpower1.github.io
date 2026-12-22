# 3D 게임 빌드 도구 (made by J.G)

`kit-3d.tar.gz` — 알싹킹 3 · 뿌링클 3 (`alssa3/`, `bburinkle3/`)를 다시 만드는 도구 묶음이에요. 게임이 아니라 보관용 파일이에요.

- `a3/port3.py`: 2버전 원본(`a3/src/alssa2.html`, `a3/src/bburinkle2.html`)에 바뀐 점을 정확히 일치하는 글자 바꾸기로 덧입혀 3버전을 만들어요.
  - 알싹킹: `python3 port3.py` → `alssa3/index.html` · 뿌링클: `MENU=bur python3 port3.py` → `bburinkle3/index.html`
  - 출력 경로는 `/home/claude/alssacking-3d/…` 기준이에요. 다른 곳에 풀면 맨 위 `SRC` · `OUT` 경로만 고쳐 주세요.
- `a3/port_toma.py` + `a3/toma/`: 콰삭토마호킹(`tomahawk1/`)을 만드는 도구예요. `alssa3/index.html`을 바탕으로 7단계 공정 · 장각 모델 · 사진을 바꿔 넣어요. `python3 port_toma.py` → `tomahawk1/index.html` (알싹킹을 고친 뒤 다시 돌리면 치환 개수가 달라질 때 멈춰요)
- 나머지 `.js` · `.css` · `.html` · `img/`는 port3.py가 끼워 넣는 조각이에요.
- 2버전 게임 폴더(`alssa2/`, `bburinkle2/`)는 12/04 사이트에서 지웠고, 원본은 이 묶음 안에만 있어요.

## 테스트 도구

`kit-tests.tar.gz` — 게임을 고친 뒤 끝까지 플레이해 보는 봇, 명예의 전당 기록 서버(Code.gs) 시뮬레이터, Apps Script v3 사본이에요. 저장소 루트에서 `tar xzf _build/kit-tests.tar.gz`로 풀면 `test/`가 생기고, 쓰는 법은 `test/README.md`에 있어요. 콰삭토마호킹은 `PW=<playwright 경로> node play_toma.js <게임 html> pc|phone 1`로 확인해요. 실제 입장 · 점수 기록은 들어 있지 않아요(가짜 샘플만).

## 처음부터 이어서 작업할 때

1. 저장소를 받아요: `git clone https://github.com/jgpower1/jgpower1.github.io`
2. 제작 키트를 풀어요: `tar xzf _build/kit-3d.tar.gz -C /home/claude` (`a3/` 생성)
3. 테스트 도구를 풀어요: `tar xzf _build/kit-tests.tar.gz` (저장소 루트에 `test/` 생성 — `.gitignore`에 들어 있어 올라가지 않아요)
4. 고친 뒤 `python3 port3.py` → 봇으로 확인 → 대상 파일만 커밋.

## 조리 수료 여권 (passport/ · passport-admin/)

`passport-kit.tar.gz` — 조리 수료 여권 기록 서버(Apps Script `Code.gs`)와 테스트 도구예요. `tar xzf _build/passport-kit.tar.gz -C /home/claude/pp`로 풀면 `kit/`이 생기고, 쓰는 법은 `kit/README.md`에 있어요.
- 교육생 앱: `passport/` (아이콘 '조리수료여권') · 관리자 앱: `passport-admin/` (아이콘 '여권관리', 공통 코드는 `passport/core.js` · `core.css`)
- 시트 주소를 바꾸면 `passport/core.js`의 CONFIG.endpoint를 고치고, 두 앱 index.html과 sw.js의 `?v=` 숫자 · CACHE 이름을 함께 올려 주세요.
