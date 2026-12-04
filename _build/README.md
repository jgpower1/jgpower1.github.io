# 3D 게임 빌드 도구 (made by J.G)

`kit-3d.tar.gz` — 알싹킹 3 · 뿌링클 3 (`alssa3/`, `bburinkle3/`)를 다시 만드는 도구 묶음이에요. 게임이 아니라 보관용 파일이에요.

- `a3/port3.py`: 2버전 원본(`a3/src/alssa2.html`, `a3/src/bburinkle2.html`)에 바뀐 점을 정확히 일치하는 글자 바꾸기로 덧입혀 3버전을 만들어요.
  - 알싹킹: `python3 port3.py` → `alssa3/index.html` · 뿌링클: `MENU=bur python3 port3.py` → `bburinkle3/index.html`
  - 출력 경로는 `/home/claude/alssacking-3d/…` 기준이에요. 다른 곳에 풀면 맨 위 `SRC` · `OUT` 경로만 고쳐 주세요.
- 나머지 `.js` · `.css` · `.html` · `img/`는 port3.py가 끼워 넣는 조각이에요.
- 2버전 게임 폴더(`alssa2/`, `bburinkle2/`)는 12/04 사이트에서 지웠고, 원본은 이 묶음 안에만 있어요.
