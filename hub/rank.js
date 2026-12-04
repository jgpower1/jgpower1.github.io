/* bhc 교육 게임 — 명예의 전당 (made by J.G)
   게임을 끝내면 끝 화면에 그 게임의 TOP 10과 내 순위를 작게 보여 줘요. hub/link.js 가 불러와요(게임마다 한 줄이면 충분).
   • 점수는 입장 게이트(window.__bhcGate.score)가 시트로 보내는 그대로 쓰고, 순위는 같은 수집기(Apps Script v3)에 물어봐요.
   • 순위: 사람(이름+점포)마다 최고 점수 하나 · 점수가 같으면 그 점수를 먼저 받은 사람이 위(고정).
   • 버거 '연습 모드' 점수는 순위에 넣지 않아요(영업 DAY 마감 점수만).
   • 수집기가 아직 v3가 아니거나 인터넷이 끊기면 조용히 아무것도 보이지 않아요.
   끝 화면 찾기: #end .e-stats 뒤(3D 게임) · #sheet .m-btns 앞(버거) · [data-hub-rank] 안(새 게임은 끝 화면에 이 표시를 달아 주세요). */
(function () {
  'use strict';
  var W = window, D = document;
  if (W.__bhcRank) return;
  var CFG = W.__BHC_GATE || {}, GAME = CFG.game, EP = CFG.endpoint;
  if (!GAME || !EP) return;
  var api = W.__bhcRank = { last: null, show: show };

  /* ---------- 점수 가로채기: 게이트가 점수를 보낼 때 같이 순위를 불러와요 ---------- */
  function practice() {                              // 연습 모드: 버거는 게임 화면에 .practice 가 붙어요 · 새 게임은 data-hub-practice="1"
    return !!D.querySelector('#scr-game.practice, [data-hub-practice="1"]');
  }
  function tagLastScore(mode) {                      // 큐에 막 들어간 점수 기록에 '연습' 표시(보내기 전에)
    try {
      var q = JSON.parse(localStorage.getItem('bhc_gate_queue') || '[]'), r = q[q.length - 1];
      if (r && r.type === 'score' && !r.mode) { r.mode = mode; localStorage.setItem('bhc_gate_queue', JSON.stringify(q)); }
    } catch (e) { }
  }
  function hook() {
    var g = W.__bhcGate; if (!g || typeof g.score !== 'function') return false;
    if (g.__rank) return true;
    var orig = g.score;
    g.score = function (pt) {
      var prac = practice(), ok = orig.apply(this, arguments);
      if (prac) tagLastScore('practice');
      else if (ok !== false) setTimeout(function () { show(Number(pt)); }, 0);    // 끝 화면이 그려진 다음에
      return ok;
    };
    g.__rank = true; return true;
  }
  if (!hook()) { var tries = 0, iv = setInterval(function () { if (hook() || ++tries > 60) clearInterval(iv); }, 250); }

  /* ---------- 끝 화면에 자리 만들기 ---------- */
  function host() {
    var a = D.querySelector('[data-hub-rank]'); if (a) return { el: a, how: 'in' };
    a = D.querySelector('#end .e-stats'); if (a) return { el: a, how: 'after' };
    a = D.querySelector('#sheet .m-btns'); if (a) return { el: a, how: 'before' };
    return null;
  }
  function mount() {
    var old = D.getElementById('bhRank'); if (old) old.remove();
    var h = host(); if (!h) return null;
    css();
    var box = D.createElement('section'); box.id = 'bhRank'; box.className = 'bhr loading'; box.setAttribute('aria-label', GAME + ' 명예의 전당');
    box.innerHTML = '<div class="bhr-h"><b>🏆 명예의 전당</b><span>' + esc(GAME) + ' TOP 10</span></div><p class="bhr-wait">순위를 불러오는 중이에요…</p>';
    if (h.how === 'in') h.el.appendChild(box); else if (h.how === 'after') h.el.parentNode.insertBefore(box, h.el.nextSibling); else h.el.parentNode.insertBefore(box, h.el);
    return box;
  }

  /* ---------- 순위 불러오기 ---------- */
  function profile() { try { var p = JSON.parse(localStorage.getItem('bhc_gate_profile') || '{}') || {}; return { nm: norm(p.name), st: norm(p.store) }; } catch (e) { return { nm: '', st: '' }; } }
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function get(url, ms) {
    var ctl = W.AbortController ? new AbortController() : null, t = ctl && setTimeout(function () { ctl.abort(); }, ms);
    return fetch(url, { method: 'GET', mode: 'cors', credentials: 'omit', cache: 'no-store', redirect: 'follow', signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (t) clearTimeout(t); if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
  }
  var seq = 0;
  function show(pt, opt) {
    var my = ++seq, box = (opt && opt.box) || mount(); if (!box) { waitHost(pt, 0); return; }
    var p = profile(), q = '?action=rank&game=' + enc(GAME) + '&nm=' + enc(p.nm) + '&st=' + enc(p.st) + (isFinite(pt) ? '&sc=' + Math.round(pt) : '') + '&n=10&_=' + Date.now();
    var once = function (retry) {
      return get(EP + q, 12000).then(function (d) {
        if (my !== seq || !D.contains(box)) return;
        if (!d || !d.ok || !(d.v >= 3) || !d.top) { box.remove(); return; }            // 수집기가 아직 예전 버전
        api.last = d; render(box, d, p, pt);
      }).catch(function () {
        if (my !== seq) return;
        if (retry) return new Promise(function (r) { setTimeout(r, 2500); }).then(function () { return once(false); });
        box.remove();
      });
    };
    once(true);
  }
  function waitHost(pt, n) { if (n > 40) return; setTimeout(function () { if (host()) show(pt); else waitHost(pt, n + 1); }, 150); }

  /* ---------- 그리기 ---------- */
  function ago(t, now) { var day = function (x) { return Math.floor((x + 9 * 36e5) / 864e5); }, d = day(now || Date.now()) - day(t); return d <= 0 ? '오늘' : d === 1 ? '어제' : d + '일 전'; }   // 한국 날짜 기준
  function who(r, p) { return r.me ? esc(p.nm || r.nm) + '<i class="bhr-mine">나</i>' : esc(r.nm); }
  function render(box, d, p, pt) {
    var top = d.top || [], me = d.me, now = d.now || Date.now(), nm = esc(p.nm || '');
    var say, medal = ['', '🥇', '🥈', '🥉'];
    if (d.excluded) say = '테스트용 이름(테스트 · ㄱㄴㄷ 같은 글자)은 명예의 전당에 올라가지 않아요.';
    else if (!me) say = top.length ? '명예의 전당에 도전해 보세요! 🏆' : '아직 기록이 없어요. 첫 번째 주인공이 되어 보세요! 🏆';
    else if (me.r === 1) say = nm + '님이 <b>1위</b>예요! 🏆 명예의 전당 맨 위에 올랐어요';
    else if (me.r <= 3) say = nm + '님 <b>' + me.r + '위</b>! ' + medal[me.r] + ' 시상대에 올랐어요';
    else if (me.r <= 10) say = nm + '님 <b>' + me.r + '위</b>! TOP 10에 들었어요 🎉';
    else {
      var tenth = top[top.length - 1] ? top[top.length - 1].sc : 0;
      say = nm + '님은 지금 <b>' + me.r + '위</b>예요. ' + (tenth >= 100 ? 'TOP 10이 모두 100점이라, 100점을 먼저 받은 순서로 정해져요 💪' : '<b>' + (tenth + 1 - me.sc) + '점</b>만 더 받으면 TOP 10! 💪');
    }
    if (me && isFinite(pt) && pt < me.sc) say += '<small>이번 ' + Math.round(pt) + '점 · 내 최고 ' + me.sc + '점</small>';
    var pod = [top[1], top[0], top[2]].map(function (r, i) {
      if (!r) return '<div class="bhr-p empty"></div>';
      var rank = r.r;
      return '<div class="bhr-p p' + rank + (r.me ? ' me' : '') + '"><div class="bhr-pi"><span class="bhr-md">' + medal[rank] + '</span><b>' + who(r, p) + '</b><small>' + esc(r.st) + '</small>' +
        '<em>' + r.sc + '점</em><i class="bhr-d">' + ago(r.t, now) + '</i></div><div class="bhr-blk">' + rank + '</div></div>';
    }).join('');
    var rows = top.slice(3).map(function (r) {
      return '<li class="' + (r.me ? 'me' : '') + '"><span class="n">' + r.r + '</span><span class="w">' + who(r, p) + '<small>' + esc(r.st) + '</small></span><span class="s">' + r.sc + '점</span><i class="bhr-d">' + ago(r.t, now) + '</i></li>';
    }).join('');
    if (me && me.r > top.length) rows += '<li class="gap" aria-hidden="true">⋯</li><li class="me"><span class="n">' + me.r + '</span><span class="w">' + nm + '<i class="bhr-mine">나</i><small>' + esc(p.st) + '</small></span><span class="s">' + me.sc + '점</span><i class="bhr-d">' + ago(me.t, now) + '</i></li>';
    box.className = 'bhr';
    box.innerHTML = '<div class="bhr-h"><b>🏆 명예의 전당</b><span>' + esc(GAME) + ' TOP 10 · 참가 ' + (d.total || 0) + '명</span></div>' +
      '<div class="bhr-say"><span class="bhr-av" aria-hidden="true">' + (CFG.mascot || '🍗') + '</span><p>' + say + '</p></div>' +
      (me ? '<div class="bhr-me">나의 최고 기록 <b>' + me.r + '위</b> · ' + me.sc + '점</div>' : '') +
      (top.length ? '<div class="bhr-pod">' + pod + '</div>' : '') +
      (rows ? '<ol class="bhr-list">' + rows + '</ol>' : '') +
      '<p class="bhr-foot">같은 점수는 먼저 받은 사람이 위예요 · 이름 가운데는 * 로 가려요</p>';
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function enc(s) { return encodeURIComponent(s == null ? '' : s); }

  var cssDone = false;
  function css() {
    if (cssDone) return; cssDone = true;
    var s = D.createElement('style'); s.id = 'bhRankCss';
    s.textContent =
      '#bhRank{box-sizing:border-box;font-size:14px;letter-spacing:0;width:100%;margin:12px 0;padding:14px 14px 10px;border-radius:20px;background:linear-gradient(180deg,#14284a,#0f1d36);color:#eef3ff;border:3px solid #0a1528;box-shadow:0 5px 0 #0a1528;font-family:inherit;text-align:left;line-height:1.35}' +
      '#bhRank *{box-sizing:border-box}' +
      '#bhRank p,#bhRank ol,#bhRank li{margin:0;padding:0;opacity:1}' +
      '#bhRank b,#bhRank small,#bhRank em,#bhRank i{letter-spacing:0}' +
      '#bhRank .bhr-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}' +
      '#bhRank .bhr-h b{font-size:18px;color:#ffd54a;font-weight:900}' +
      '#bhRank .bhr-h span{font-size:12.5px;font-weight:700;color:#9fb3d9}' +
      '#bhRank .bhr-wait{margin:6px 0 4px;font-size:14px;color:#9fb3d9;font-weight:700}' +
      '#bhRank .bhr-say{display:flex;align-items:center;gap:10px;margin:0 0 8px}' +
      '#bhRank .bhr-av{flex:none;width:52px;height:52px;border-radius:50%;background:#fff6dc;border:2.5px solid #ffd54a;display:grid;place-items:center;overflow:hidden;font-size:28px}' +
      '#bhRank .bhr-av img,#bhRank .bhr-av svg{width:100%;height:100%;object-fit:contain;display:block}' +
      '#bhRank .bhr-say p{position:relative;margin:0;flex:1;min-width:0;padding:9px 12px;border-radius:14px;background:#fffdf6;color:#10213a;font-size:14.5px;font-weight:800}' +
      '#bhRank .bhr-say p::before{content:"";position:absolute;left:-7px;top:50%;margin-top:-7px;border:7px solid transparent;border-right-color:#fffdf6;border-left:0}' +
      '#bhRank .bhr-say p b{color:#d9480f}' +
      '#bhRank .bhr-say small{display:block;margin-top:2px;font-size:12.5px;color:#5a6c88;font-weight:700}' +
      '#bhRank .bhr-me{margin:0 auto 10px;width:max-content;max-width:100%;padding:6px 16px;border-radius:99px;border:2px solid #38d0e8;box-shadow:0 0 12px rgba(56,208,232,.35);font-size:14px;font-weight:800;color:#fff}' +
      '#bhRank .bhr-me b{color:#38d0e8}' +
      '#bhRank .bhr-pod{display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:6px;align-items:end;margin:4px 0 8px}' +
      '#bhRank .bhr-p{display:flex;flex-direction:column;align-items:stretch;min-width:0}' +
      '#bhRank .bhr-pi{display:flex;flex-direction:column;align-items:center;gap:1px;padding:0 2px 4px;min-width:0;text-align:center}' +
      '#bhRank .bhr-pi b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:900;color:#ffd54a}' +
      '#bhRank .bhr-p.p2 .bhr-pi b{color:#e5e8ee}' +
      '#bhRank .bhr-p.p3 .bhr-pi b{color:#ffb070}' +
      '#bhRank .bhr-pi small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;color:#9fb3d9;font-weight:700}' +
      '#bhRank .bhr-pi em{font-style:normal;font-size:12.5px;font-weight:800;color:#fff}' +
      '#bhRank .bhr-md{font-size:16px;line-height:1}' +
      '#bhRank .bhr-blk{display:grid;place-items:center;border-radius:10px 10px 4px 4px;font-size:22px;font-weight:900;color:#1b2333;animation:bhrUp .5s ease-out both}' +
      '#bhRank .bhr-p.p1 .bhr-blk{height:64px;background:linear-gradient(#ffd54a,#f29a1f)}' +
      '#bhRank .bhr-p.p2 .bhr-blk{height:48px;background:linear-gradient(#f1f3f6,#aeb4bf);animation-delay:.08s}' +
      '#bhRank .bhr-p.p3 .bhr-blk{height:38px;background:linear-gradient(#ffb070,#e8731e);animation-delay:.16s}' +
      '#bhRank .bhr-p.me .bhr-blk{outline:3px solid #38d0e8;outline-offset:2px}' +
      '@keyframes bhrUp{from{transform:scaleY(.2);transform-origin:bottom;opacity:.4}to{transform:none;opacity:1}}' +
      '#bhRank .bhr-d{display:inline-block;padding:1px 6px;border-radius:99px;background:#2f6fd6;color:#fff;font-style:normal;font-size:10.5px;font-weight:800;white-space:nowrap}' +
      '#bhRank .bhr-mine{display:inline-block;margin-left:4px;padding:0 5px;border-radius:6px;background:#38d0e8;color:#0a1528;font-style:normal;font-size:10.5px;font-weight:900;vertical-align:1px}' +
      '#bhRank .bhr-list{list-style:none;margin:0;padding:0;border-top:1px solid rgba(255,255,255,.12)}' +
      '#bhRank .bhr-list li{display:flex;align-items:center;gap:8px;min-height:32px;padding:3px 6px;border-bottom:1px solid rgba(255,255,255,.08);font-size:13.5px}' +
      '#bhRank .bhr-list .n{flex:none;width:22px;text-align:center;font-weight:900;color:#9fb3d9}' +
      '#bhRank .bhr-list .w{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}' +
      '#bhRank .bhr-list .w small{margin-left:6px;font-size:11.5px;color:#9fb3d9;font-weight:700}' +
      '#bhRank .bhr-list .s{flex:none;font-weight:900;color:#38d0e8}' +
      '#bhRank .bhr-list li.me{background:rgba(56,208,232,.16);border-radius:8px}' +
      '#bhRank .bhr-list li.gap{justify-content:center;min-height:18px;color:#5a7099;border:0}' +
      '#bhRank .bhr-foot{margin:7px 0 0;font-size:11px;color:#7f93ba;font-weight:600;text-align:center}' +
      '@media (prefers-reduced-motion:reduce){#bhRank .bhr-blk{animation:none}}';
    D.head.appendChild(s);
  }
})();
