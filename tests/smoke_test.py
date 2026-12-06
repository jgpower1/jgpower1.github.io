"""기본 검사 (브라우저 없이 빠르게) — AI 오피스의 검사 게이트용.

저장소 루트에서: python3 tests/smoke_test.py
통과하면 0, 하나라도 깨지면 1로 끝나요. 게임을 끝까지 해 보는 봇은 _build/kit-tests.tar.gz 에 따로 있어요.

확인하는 것
- 게임 목록(hub/games.json)과 앱 정보(manifest)가 올바른 JSON이고, 적힌 그림·아이콘·게임 폴더가 실제로 있는지
- 각 게임 폴더에 index.html · manifest.json 이 있고, manifest 아이콘 파일이 있는지
- 각 HTML 이 <html> … </html> 로 끝까지 있고, 안에 든 <script> 가 문법 오류 없는지(node --check, 실행은 안 함)
- 서비스 워커(sw.js)가 미리 받아 두는 파일이 모두 있는지
"""
import json, os, re, shutil, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []
passed = 0


def check(ok, msg):
    global passed
    print(('✅ ' if ok else '❌ ') + msg)
    passed += bool(ok)
    if not ok:
        fails.append(msg)
    return ok


def exists(rel):
    return os.path.exists(os.path.join(ROOT, rel))


def load_json(rel):
    try:
        with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:  # noqa: BLE001
        check(False, f'{rel} 를 JSON 으로 읽지 못함: {e}')
        return None


NODE = shutil.which('node')


def js_ok(src, module):
    """node --check 로 스크립트 문법을 확인한다(실행은 하지 않음). node 가 없으면 건너뜀."""
    if not NODE:
        return True
    with tempfile.NamedTemporaryFile('w', suffix='.mjs' if module else '.js', delete=False, encoding='utf-8') as f:
        f.write(src)
    try:
        return subprocess.run([NODE, '--check', f.name], capture_output=True).returncode == 0
    finally:
        os.unlink(f.name)


def check_html(rel):
    if not check(exists(rel), f'{rel} 있음'):
        return
    with open(os.path.join(ROOT, rel), encoding='utf-8') as f:
        html = f.read()
    check(re.search(r'<html[\s>]', html, re.I) and re.search(r'</html>\s*$', html, re.I),
          f'{rel} 가 <html> … </html> 로 끝까지 있음')
    scripts = re.findall(r'<script(?![^>]*\bsrc=)(?![^>]*type="(?:importmap|application/json|x-[^"]*)")([^>]*)>(.*?)</script>', html, re.S | re.I)
    bad = [k for k, (attrs, s) in enumerate(scripts) if s.strip() and not js_ok(s, 'module' in attrs)]
    check(not bad, f'{rel} 안의 스크립트 {len(scripts)}개 문법' + (f' (깨진 것: {bad})' if bad else '') + ('' if NODE else ' — node 없음, 건너뜀'))


# 1) 게임 목록 앱
check_html('index.html')
man = load_json('manifest.webmanifest')
if man:
    for ic in man.get('icons', []):
        check(exists(ic['src']), f"앱 아이콘 {ic['src']} 있음")
games = load_json('hub/games.json')
if games:
    cats = {c['id'] for c in games.get('categories', [])}
    check(len(games.get('games', [])) > 0, 'games.json 에 게임이 1개 이상')
    for g in games.get('games', []):
        gid = g.get('id', '?')
        check(g.get('cat') in cats, f'{gid}: 분류 {g.get("cat")} 가 categories 에 있음')
        check(exists(g['url'].rstrip('/') + '/index.html'), f'{gid}: 게임 폴더 {g["url"]} 에 index.html 있음')
        check(exists(g['img']), f'{gid}: 목록 그림 {g["img"]} 있음')

# 2) 각 게임 / 앱 폴더
for d in sorted(os.listdir(ROOT)):
    if d.startswith(('.', '_')) or d in ('hub', 'tests', 'test') or not os.path.isdir(os.path.join(ROOT, d)):
        continue
    check_html(f'{d}/index.html')
    if exists(f'{d}/manifest.json'):
        m = load_json(f'{d}/manifest.json')
        for ic in (m or {}).get('icons', []):
            check(exists(f"{d}/{ic['src']}"), f"{d}: 아이콘 {ic['src']} 있음")

# 3) 서비스 워커가 미리 받는 파일
with open(os.path.join(ROOT, 'sw.js'), encoding='utf-8') as f:
    sw = f.read()
core = re.search(r'const CORE\s*=\s*\[(.*?)\];', sw, re.S)
if check(bool(core), 'sw.js 에 CORE 목록 있음'):
    for p in re.findall(r"'\./([^']*)'", core.group(1)):
        check(p == '' or exists(p), f'sw.js 미리 받기: ./{p} 있음')

print()
print(f'{passed} passed, {len(fails)} failed')   # AI 오피스가 검사 개수를 읽는 줄
if fails:
    print(f'검사 실패 {len(fails)}개')
    sys.exit(1)
print('검사 모두 통과')
