/* bhc 조리 수료 여권 — 교육생 앱 · 관리자 앱 공통 코드   made by J.G
   시트 주소(endpoint)를 바꿀 때는 이 파일의 CONFIG만 고치고, 두 앱 index.html의 core.js?v= 숫자를 올려 주세요. */
(function () {
  'use strict';
  var PP = window.PP = {};
  var here = (document.currentScript && document.currentScript.src) || location.href;
  PP.ASSET = new URL('assets/', here).href;
  PP.CONFIG = { endpoint: "https://script.google.com/macros/s/AKfycbwklPVdOKFIdL-A9Dk9BY89VumbNcvfsCPt3MaQ5TL4fYMdB4K5V5Oph5J6TUCC76M/exec", token: 'bhc-passport-7c41' };

  /* 실습 체크 3 + 매뉴얼 인지 22 (서버 Code.gs의 STAMP_ITEMS와 같은 순서) */
  PP.PRAC = [
    ['P1', '신선육 물빼기, 북채·통날개 절개, 절각 방법'],
    ['P2', '기름 정제·폐유·산가측정 관리방법'],
    ['P3', 'CS 클레임 접수 방법']
  ];
  PP.MAN = [
    ['M1', '뿌링클 한마리'], ['M2', '뿌링클·커링클 반반'], ['M3', '뿌링클 핫 콤보'], ['M4', '뿌링클 순살'],
    ['M5', '맛초킹 한마리'], ['M6', '레드킹 윙'], ['M7', '맛초킹·레드킹 순살'], ['M8', '닭똥집 튀김 3종'],
    ['M9', '치킨스넥·닭목살튀김'], ['M10', '후라이드 한마리'], ['M11', '양념킹 반반'], ['M12', '핫후라이드 스틱'],
    ['M13', '양념킹 순살'], ['M14', '스윗칠리킹 한마리'], ['M15', '스윗칠리킹 반반'], ['M16', '콰삭킹 반·콰삭양념킹 반'],
    ['M17', '콰삭킹 순살'], ['M18', '콰삭모짜킹 순살'], ['M19', '쏘이갈릭킹 (오리지널·순살)'], ['M20', '골드킹 3&7콤보'],
    ['M21', '골드킹 순살'], ['M22', '알싹킹 한마리']
  ];
  PP.ALL = PP.PRAC.concat(PP.MAN);
  PP.EVAL = 10; PP.BEER = 10; PP.MAX = 3;
  PP.label = function (key) {
    for (var i = 0; i < PP.ALL.length; i++) if (PP.ALL[i][0] === key) return PP.ALL[i][1];
    if (key === 'PF') return '여권 사진';
    if (key === 'SG') return '소지자 서명';
    if (key.charAt(0) === 'E') return '실기평가 ' + key.slice(1) + '번 치킨';
    if (key.charAt(0) === 'B') return '비어존 제품 ' + key.slice(1);
    return key;
  };

  PP.thumb = function (f, w) { return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(f) + '&sz=w' + (w || 600); };
  PP.full = function (f) { return 'https://drive.google.com/file/d/' + encodeURIComponent(f) + '/view'; };
  PP.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  };
  PP.connected = function () { return !!PP.CONFIG.endpoint && PP.CONFIG.endpoint.indexOf('__') !== 0; };

  function mk(code, j) { var e = new Error(code); e.code = code; e.res = j; return e; }
  PP.api = function (a, data) {
    if (!PP.connected()) return Promise.reject(mk('not connected'));
    var body = { k: PP.CONFIG.token, a: a };
    for (var k in data) if (Object.prototype.hasOwnProperty.call(data, k)) body[k] = data[k];
    return fetch(PP.CONFIG.endpoint, {
      method: 'POST', redirect: 'follow', credentials: 'omit', cache: 'no-store',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body)
    }).then(function (r) { return r.text(); }, function () { throw mk('network'); })
      .then(function (t) {
        var j; try { j = JSON.parse(t); } catch (e) { throw mk('server'); }
        if (!j || !j.ok) throw mk((j && j.error) || 'server', j);
        return j;
      });
  };
  PP.MSG = {
    'network': '인터넷 연결이 약해요. 연결되면 다시 해 주세요.',
    'server': '서버 응답이 늦어요. 잠시 후 다시 해 주세요.',
    'not connected': '아직 시트 연결 전이에요. 가맹교육팀에 알려 주세요.',
    'not ready': '아직 시트 연결 전이에요. 가맹교육팀에 알려 주세요.',
    'bad token': '앱 설정이 맞지 않아요. 가맹교육팀에 알려 주세요.',
    'no name': '이름을 2자 이상 적어 주세요.',
    'no store': '점포명을 2자 이상 적어 주세요.',
    'no cohort': '기수를 골라 주세요.',
    'no phone4': '휴대폰 번호 뒤 4자리를 적어 주세요.',
    'need name store phone4': '이름 · 점포명 · 휴대폰 뒤 4자리를 모두 적어 주세요.',
    'not found': '맞는 여권을 찾지 못했어요. 이름 · 점포명 · 번호를 다시 확인해 주세요.',
    'too many tries': '여러 번 틀려서 10분 동안 막아 두었어요. 잠시 후 다시 해 주세요.',
    'bad login': '이 휴대폰의 여권 정보가 맞지 않아요. [내 여권 다시 열기]로 들어와 주세요.',
    'full': '한 항목에 사진은 3장까지 올릴 수 있어요.',
    'stamped': '직인이 찍힌 항목은 사진을 바꿀 수 없어요.',
    'certified': '수료 인증이 끝난 여권은 바꿀 수 없어요.',
    'approved': '강사님 인증이 끝나 사진을 바꿀 수 없어요.',
    'mem full': '추억 사진은 점포 사진·단체 사진 각각 10장까지 올릴 수 있어요.',
    'not mine': '내가 올린 사진만 지울 수 있어요.',
    'video size': '동영상은 500MB까지 올릴 수 있어요.',
    'video full': '수료 동영상은 기수마다 3편까지 올릴 수 있어요.',
    'video start': '동영상 올리기를 시작하지 못했어요. 서버 코드의 allowVideo 실행(권한 허용)을 확인해 주세요.',
    'video chunk': '동영상을 올리다 끊겼어요. 다시 올려 주세요.',
    'video expired': '동영상 올리기 시간이 지났어요. 다시 올려 주세요.',
    'bad link': '링크는 https:// 로 시작하는 주소만 넣을 수 있어요.',
    'no title': '공지 제목을 적어 주세요.',
    'no notice': '공지를 찾지 못했어요. 새로 고침 해 주세요.',
    'bad photo': '사진을 읽지 못했어요. 다른 사진으로 다시 골라 주세요.',
    'too large': '사진이 너무 커요. 다른 사진으로 골라 주세요.',
    'bad key': '앱을 닫았다가 다시 열어 주세요.',
    'need name pin': '이름과 PIN을 적어 주세요.',
    'wrong pin': '이름이나 PIN이 맞지 않아요.',
    'admin login': '다시 로그인해 주세요.',
    'chief only': '수료 인증은 팀장만 할 수 있어요.',
    'bad score': '점수를 확인해 주세요. 이론·실기는 40점, 태도는 20점까지예요.',
    'cohort exists': '같은 이름의 기수가 이미 있어요.',
    'no trainee': '교육생을 찾지 못했어요. 목록을 새로 고쳐 주세요.',
    'no photo': '이미 지워진 사진이에요.',
    'no cohort name': '기수 이름을 2자 이상 적어 주세요.',
    'cohort has trainees': '이 기수로 여권을 만든 교육생이 있어요. 한 번 더 확인하고 지워 주세요.',
    'chief only delete': '교육생이 있는 기수는 팀장만 지울 수 있어요.',
    'unknown action': '기록 서버 코드가 예전 버전이에요. 시트의 Apps Script를 새 코드로 바꾸고 새 버전으로 배포해 주세요.'
  };
  PP.msg = function (e) { var c = (e && e.code) || String(e); return PP.MSG[c] || ('잠시 후 다시 해 주세요. (' + c + ')'); };

  /* 사진 줄이기: 긴 쪽 1600px, JPEG */
  PP.compress = function (file, max, q) {
    max = max || 1600; q = q || 0.82;
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
        var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        var d = c.toDataURL('image/jpeg', q);
        res({ dataUrl: d, mime: 'image/jpeg' });
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej(mk('bad photo')); };
      img.src = url;
    });
  };

  PP.store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { } }
  };

  /* 직인 그림 */
  function rot(key) { var h = 0; key = String(key); for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0; return (Math.abs(h) % 17) - 8; }
  PP.stamp = function (kind, key) {
    var r = rot(key || kind);
    if (kind === 'good') return '<span class="stamp st-good" style="--r:' + r + 'deg" role="img" aria-label="GOOD 직인"><span class="st-in">'
      + '<img src="' + PP.ASSET + 'script.png" alt=""><b>GOOD</b><i>★</i></span></span>';
    if (kind === 'done') return '<span class="stamp st-done" style="--r:' + r + 'deg" role="img" aria-label="수료 도장"><span class="st-in">'
      + '<small>bhc 기초과정</small><b>수료</b><em>COMPLETED</em></span></span>';
    if (kind === 'silver') return '<span class="stamp st-silver" style="--r:' + r + 'deg" role="img" aria-label="실버 인증 도장"><span class="st-in">'
      + '<i>☆</i><b>SILVER</b><small>실버 인증</small></span></span>';
    if (kind === 'gold') return '<span class="stamp st-gold" style="--r:' + r + 'deg" role="img" aria-label="골드 인증 도장"><span class="st-in">'
      + '<i>★</i><b>GOLD</b><small>bhc 마스터</small></span></span>';
    return '';
  };
  PP.seal = function () {
    return '<div class="seal" role="img" aria-label="EXCELLENT 금장 씰">' + SEAL_SVG
      + '<img class="seal-emb" src="' + PP.ASSET + 'emblem-gold.png" alt=""></div>';
  };
  var SEAL_SVG = "<svg width=\"100%\" height=\"100%\" viewBox=\"0 0 200 200\" aria-label=\"EXCELLENT 금장 수료 스티커\">\n<defs>\n<linearGradient id=\"sgRim\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF1B8\"/><stop offset=\"0.3\" stop-color=\"#D9AE45\"/><stop offset=\"0.55\" stop-color=\"#9C7416\"/><stop offset=\"0.75\" stop-color=\"#F2D57A\"/><stop offset=\"1\" stop-color=\"#7A5A0F\"/></linearGradient>\n<radialGradient id=\"sgFace\" cx=\"0.4\" cy=\"0.34\" r=\"0.78\"><stop offset=\"0\" stop-color=\"#FFF8DA\"/><stop offset=\"0.38\" stop-color=\"#F0D27A\"/><stop offset=\"0.75\" stop-color=\"#D4A73A\"/><stop offset=\"1\" stop-color=\"#A57B1A\"/></radialGradient>\n<linearGradient id=\"sgBanner\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9C7416\"/><stop offset=\"0.45\" stop-color=\"#C89A2C\"/><stop offset=\"1\" stop-color=\"#7A5A0F\"/></linearGradient>\n<linearGradient id=\"sgTail\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5E450B\"/><stop offset=\"1\" stop-color=\"#8B6914\"/></linearGradient>\n<path id=\"sgTop\" d=\"M 26.5,100 A 73.5,73.5 0 0 1 173.5,100\"/>\n<path id=\"sgBot\" d=\"M 19,100 A 81,81 0 0 0 181,100\"/>\n</defs>\n<polygon points=\"100.00,0.80 104.08,6.49 108.65,1.18 112.22,7.20 117.23,2.31 120.26,8.62 125.67,4.18 128.15,10.73 133.93,6.78 135.82,13.52 141.92,10.09 143.22,16.98 149.60,14.09 150.29,21.06 156.90,18.74 156.98,25.74 163.76,24.01 163.24,30.99 170.14,29.86 169.01,36.76 175.99,36.24 174.26,43.02 181.26,43.10 178.94,49.71 185.91,50.40 183.02,56.78 189.91,58.08 186.48,64.18 193.22,66.07 189.27,71.85 195.82,74.33 191.38,79.74 197.69,82.77 192.80,87.78 198.82,91.35 193.51,95.92 199.20,100.00 193.51,104.08 198.82,108.65 192.80,112.22 197.69,117.23 191.38,120.26 195.82,125.67 189.27,128.15 193.22,133.93 186.48,135.82 189.91,141.92 183.02,143.22 185.91,149.60 178.94,150.29 181.26,156.90 174.26,156.98 175.99,163.76 169.01,163.24 170.14,170.14 163.24,169.01 163.76,175.99 156.98,174.26 156.90,181.26 150.29,178.94 149.60,185.91 143.22,183.02 141.92,189.91 135.82,186.48 133.93,193.22 128.15,189.27 125.67,195.82 120.26,191.38 117.23,197.69 112.22,192.80 108.65,198.82 104.08,193.51 100.00,199.20 95.92,193.51 91.35,198.82 87.78,192.80 82.77,197.69 79.74,191.38 74.33,195.82 71.85,189.27 66.07,193.22 64.18,186.48 58.08,189.91 56.78,183.02 50.40,185.91 49.71,178.94 43.10,181.26 43.02,174.26 36.24,175.99 36.76,169.01 29.86,170.14 30.99,163.24 24.01,163.76 25.74,156.98 18.74,156.90 21.06,150.29 14.09,149.60 16.98,143.22 10.09,141.92 13.52,135.82 6.78,133.93 10.73,128.15 4.18,125.67 8.62,120.26 2.31,117.23 7.20,112.22 1.18,108.65 6.49,104.08 0.80,100.00 6.49,95.92 1.18,91.35 7.20,87.78 2.31,82.77 8.62,79.74 4.18,74.33 10.73,71.85 6.78,66.07 13.52,64.18 10.09,58.08 16.98,56.78 14.09,50.40 21.06,49.71 18.74,43.10 25.74,43.02 24.01,36.24 30.99,36.76 29.86,29.86 36.76,30.99 36.24,24.01 43.02,25.74 43.10,18.74 49.71,21.06 50.40,14.09 56.78,16.98 58.08,10.09 64.18,13.52 66.07,6.78 71.85,10.73 74.33,4.18 79.74,8.62 82.77,2.31 87.78,7.20 91.35,1.18 95.92,6.49\" fill=\"url(#sgRim)\" stroke=\"#7A5A0F\" stroke-width=\"0.4\" stroke-linejoin=\"round\"/>\n<circle cx=\"100\" cy=\"100\" r=\"92.2\" fill=\"url(#sgFace)\" stroke=\"#6B4E0E\" stroke-width=\"0.5\"/>\n<circle cx=\"100.4\" cy=\"100.5\" r=\"89.6\" fill=\"none\" stroke=\"#FFF5CC\" stroke-width=\"1.2\" opacity=\"0.7\"/>\n<circle cx=\"100\" cy=\"100\" r=\"89.6\" fill=\"none\" stroke=\"#4A3508\" stroke-width=\"1.2\"/>\n<g fill=\"#4A3508\"><circle cx=\"186.60\" cy=\"100.00\" r=\"0.95\"/><circle cx=\"186.27\" cy=\"107.55\" r=\"0.95\"/><circle cx=\"185.28\" cy=\"115.04\" r=\"0.95\"/><circle cx=\"183.65\" cy=\"122.41\" r=\"0.95\"/><circle cx=\"181.38\" cy=\"129.62\" r=\"0.95\"/><circle cx=\"178.49\" cy=\"136.60\" r=\"0.95\"/><circle cx=\"175.00\" cy=\"143.30\" r=\"0.95\"/><circle cx=\"170.94\" cy=\"149.67\" r=\"0.95\"/><circle cx=\"166.34\" cy=\"155.67\" r=\"0.95\"/><circle cx=\"161.24\" cy=\"161.24\" r=\"0.95\"/><circle cx=\"155.67\" cy=\"166.34\" r=\"0.95\"/><circle cx=\"149.67\" cy=\"170.94\" r=\"0.95\"/><circle cx=\"143.30\" cy=\"175.00\" r=\"0.95\"/><circle cx=\"136.60\" cy=\"178.49\" r=\"0.95\"/><circle cx=\"129.62\" cy=\"181.38\" r=\"0.95\"/><circle cx=\"122.41\" cy=\"183.65\" r=\"0.95\"/><circle cx=\"115.04\" cy=\"185.28\" r=\"0.95\"/><circle cx=\"107.55\" cy=\"186.27\" r=\"0.95\"/><circle cx=\"100.00\" cy=\"186.60\" r=\"0.95\"/><circle cx=\"92.45\" cy=\"186.27\" r=\"0.95\"/><circle cx=\"84.96\" cy=\"185.28\" r=\"0.95\"/><circle cx=\"77.59\" cy=\"183.65\" r=\"0.95\"/><circle cx=\"70.38\" cy=\"181.38\" r=\"0.95\"/><circle cx=\"63.40\" cy=\"178.49\" r=\"0.95\"/><circle cx=\"56.70\" cy=\"175.00\" r=\"0.95\"/><circle cx=\"50.33\" cy=\"170.94\" r=\"0.95\"/><circle cx=\"44.33\" cy=\"166.34\" r=\"0.95\"/><circle cx=\"38.76\" cy=\"161.24\" r=\"0.95\"/><circle cx=\"33.66\" cy=\"155.67\" r=\"0.95\"/><circle cx=\"29.06\" cy=\"149.67\" r=\"0.95\"/><circle cx=\"25.00\" cy=\"143.30\" r=\"0.95\"/><circle cx=\"21.51\" cy=\"136.60\" r=\"0.95\"/><circle cx=\"18.62\" cy=\"129.62\" r=\"0.95\"/><circle cx=\"16.35\" cy=\"122.41\" r=\"0.95\"/><circle cx=\"14.72\" cy=\"115.04\" r=\"0.95\"/><circle cx=\"13.73\" cy=\"107.55\" r=\"0.95\"/><circle cx=\"13.40\" cy=\"100.00\" r=\"0.95\"/><circle cx=\"13.73\" cy=\"92.45\" r=\"0.95\"/><circle cx=\"14.72\" cy=\"84.96\" r=\"0.95\"/><circle cx=\"16.35\" cy=\"77.59\" r=\"0.95\"/><circle cx=\"18.62\" cy=\"70.38\" r=\"0.95\"/><circle cx=\"21.51\" cy=\"63.40\" r=\"0.95\"/><circle cx=\"25.00\" cy=\"56.70\" r=\"0.95\"/><circle cx=\"29.06\" cy=\"50.33\" r=\"0.95\"/><circle cx=\"33.66\" cy=\"44.33\" r=\"0.95\"/><circle cx=\"38.76\" cy=\"38.76\" r=\"0.95\"/><circle cx=\"44.33\" cy=\"33.66\" r=\"0.95\"/><circle cx=\"50.33\" cy=\"29.06\" r=\"0.95\"/><circle cx=\"56.70\" cy=\"25.00\" r=\"0.95\"/><circle cx=\"63.40\" cy=\"21.51\" r=\"0.95\"/><circle cx=\"70.38\" cy=\"18.62\" r=\"0.95\"/><circle cx=\"77.59\" cy=\"16.35\" r=\"0.95\"/><circle cx=\"84.96\" cy=\"14.72\" r=\"0.95\"/><circle cx=\"92.45\" cy=\"13.73\" r=\"0.95\"/><circle cx=\"100.00\" cy=\"13.40\" r=\"0.95\"/><circle cx=\"107.55\" cy=\"13.73\" r=\"0.95\"/><circle cx=\"115.04\" cy=\"14.72\" r=\"0.95\"/><circle cx=\"122.41\" cy=\"16.35\" r=\"0.95\"/><circle cx=\"129.62\" cy=\"18.62\" r=\"0.95\"/><circle cx=\"136.60\" cy=\"21.51\" r=\"0.95\"/><circle cx=\"143.30\" cy=\"25.00\" r=\"0.95\"/><circle cx=\"149.67\" cy=\"29.06\" r=\"0.95\"/><circle cx=\"155.67\" cy=\"33.66\" r=\"0.95\"/><circle cx=\"161.24\" cy=\"38.76\" r=\"0.95\"/><circle cx=\"166.34\" cy=\"44.33\" r=\"0.95\"/><circle cx=\"170.94\" cy=\"50.33\" r=\"0.95\"/><circle cx=\"175.00\" cy=\"56.70\" r=\"0.95\"/><circle cx=\"178.49\" cy=\"63.40\" r=\"0.95\"/><circle cx=\"181.38\" cy=\"70.38\" r=\"0.95\"/><circle cx=\"183.65\" cy=\"77.59\" r=\"0.95\"/><circle cx=\"185.28\" cy=\"84.96\" r=\"0.95\"/><circle cx=\"186.27\" cy=\"92.45\" r=\"0.95\"/></g>\n<circle cx=\"100\" cy=\"100\" r=\"83.8\" fill=\"none\" stroke=\"#4A3508\" stroke-width=\"0.6\"/>\n<path d=\"M106.00,100.00L163.50,100.00M105.99,100.31L163.41,103.32M105.97,100.63L163.15,106.64M105.93,100.94L162.72,109.93M105.87,101.25L162.11,113.20M105.80,101.55L161.34,116.44M105.71,101.85L160.39,119.62M105.60,102.15L159.28,122.76M105.48,102.44L158.01,125.83M105.35,102.72L156.58,128.83M105.20,103.00L154.99,131.75M105.03,103.27L153.26,134.58M104.85,103.53L151.37,137.32M104.66,103.78L149.35,139.96M104.46,104.01L147.19,142.49M104.24,104.24L144.90,144.90M104.01,104.46L142.49,147.19M103.78,104.66L139.96,149.35M103.53,104.85L137.32,151.37M103.27,105.03L134.58,153.26M103.00,105.20L131.75,154.99M102.72,105.35L128.83,156.58M102.44,105.48L125.83,158.01M102.15,105.60L122.76,159.28M101.85,105.71L119.62,160.39M101.55,105.80L116.44,161.34M101.25,105.87L113.20,162.11M100.94,105.93L109.93,162.72M100.63,105.97L106.64,163.15M100.31,105.99L103.32,163.41M100.00,106.00L100.00,163.50M99.69,105.99L96.68,163.41M99.37,105.97L93.36,163.15M99.06,105.93L90.07,162.72M98.75,105.87L86.80,162.11M98.45,105.80L83.56,161.34M98.15,105.71L80.38,160.39M97.85,105.60L77.24,159.28M97.56,105.48L74.17,158.01M97.28,105.35L71.17,156.58M97.00,105.20L68.25,154.99M96.73,105.03L65.42,153.26M96.47,104.85L62.68,151.37M96.22,104.66L60.04,149.35M95.99,104.46L57.51,147.19M95.76,104.24L55.10,144.90M95.54,104.01L52.81,142.49M95.34,103.78L50.65,139.96M95.15,103.53L48.63,137.32M94.97,103.27L46.74,134.58M94.80,103.00L45.01,131.75M94.65,102.72L43.42,128.83M94.52,102.44L41.99,125.83M94.40,102.15L40.72,122.76M94.29,101.85L39.61,119.62M94.20,101.55L38.66,116.44M94.13,101.25L37.89,113.20M94.07,100.94L37.28,109.93M94.03,100.63L36.85,106.64M94.01,100.31L36.59,103.32M94.00,100.00L36.50,100.00M94.01,99.69L36.59,96.68M94.03,99.37L36.85,93.36M94.07,99.06L37.28,90.07M94.13,98.75L37.89,86.80M94.20,98.45L38.66,83.56M94.29,98.15L39.61,80.38M94.40,97.85L40.72,77.24M94.52,97.56L41.99,74.17M94.65,97.28L43.42,71.17M94.80,97.00L45.01,68.25M94.97,96.73L46.74,65.42M95.15,96.47L48.63,62.68M95.34,96.22L50.65,60.04M95.54,95.99L52.81,57.51M95.76,95.76L55.10,55.10M95.99,95.54L57.51,52.81M96.22,95.34L60.04,50.65M96.47,95.15L62.68,48.63M96.73,94.97L65.42,46.74M97.00,94.80L68.25,45.01M97.28,94.65L71.17,43.42M97.56,94.52L74.17,41.99M97.85,94.40L77.24,40.72M98.15,94.29L80.38,39.61M98.45,94.20L83.56,38.66M98.75,94.13L86.80,37.89M99.06,94.07L90.07,37.28M99.37,94.03L93.36,36.85M99.69,94.01L96.68,36.59M100.00,94.00L100.00,36.50M100.31,94.01L103.32,36.59M100.63,94.03L106.64,36.85M100.94,94.07L109.93,37.28M101.25,94.13L113.20,37.89M101.55,94.20L116.44,38.66M101.85,94.29L119.62,39.61M102.15,94.40L122.76,40.72M102.44,94.52L125.83,41.99M102.72,94.65L128.83,43.42M103.00,94.80L131.75,45.01M103.27,94.97L134.58,46.74M103.53,95.15L137.32,48.63M103.78,95.34L139.96,50.65M104.01,95.54L142.49,52.81M104.24,95.76L144.90,55.10M104.46,95.99L147.19,57.51M104.66,96.22L149.35,60.04M104.85,96.47L151.37,62.68M105.03,96.73L153.26,65.42M105.20,97.00L154.99,68.25M105.35,97.28L156.58,71.17M105.48,97.56L158.01,74.17M105.60,97.85L159.28,77.24M105.71,98.15L160.39,80.38M105.80,98.45L161.34,83.56M105.87,98.75L162.11,86.80M105.93,99.06L162.72,90.07M105.97,99.37L163.15,93.36M105.99,99.69L163.41,96.68\" stroke=\"#8B6914\" stroke-width=\"0.25\" opacity=\"0.32\"/>\n<circle cx=\"100\" cy=\"100\" r=\"64.3\" fill=\"none\" stroke=\"#4A3508\" stroke-width=\"0.55\"/>\n<circle cx=\"100\" cy=\"100\" r=\"69.3\" fill=\"none\" stroke=\"#4A3508\" stroke-width=\"0.55\"/>\n<path d=\"M164.90,100.00L168.70,100.00M164.86,102.26L168.66,102.40M164.74,104.53L168.53,104.79M164.54,106.78L168.32,107.18M164.27,109.03L168.03,109.56M163.91,111.27L167.66,111.93M163.48,113.49L167.20,114.28M162.97,115.70L166.66,116.62M162.39,117.89L166.04,118.94M161.72,120.06L165.34,121.23M160.99,122.20L164.56,123.50M160.17,124.31L163.70,125.74M159.29,126.40L162.76,127.94M158.33,128.45L161.75,130.12M157.30,130.47L160.66,132.25M156.21,132.45L159.50,134.35M155.04,134.39L158.26,136.41M153.80,136.29L156.95,138.42M152.51,138.15L155.58,140.38M151.14,139.96L154.14,142.30M149.72,141.72L152.63,144.16M148.23,143.43L151.05,145.97M146.69,145.08L149.42,147.72M145.08,146.69L147.72,149.42M143.43,148.23L145.97,151.05M141.72,149.72L144.16,152.63M139.96,151.14L142.30,154.14M138.15,152.51L140.38,155.58M136.29,153.80L138.42,156.95M134.39,155.04L136.41,158.26M132.45,156.21L134.35,159.50M130.47,157.30L132.25,160.66M128.45,158.33L130.12,161.75M126.40,159.29L127.94,162.76M124.31,160.17L125.74,163.70M122.20,160.99L123.50,164.56M120.06,161.72L121.23,165.34M117.89,162.39L118.94,166.04M115.70,162.97L116.62,166.66M113.49,163.48L114.28,167.20M111.27,163.91L111.93,167.66M109.03,164.27L109.56,168.03M106.78,164.54L107.18,168.32M104.53,164.74L104.79,168.53M102.26,164.86L102.40,168.66M100.00,164.90L100.00,168.70M97.74,164.86L97.60,168.66M95.47,164.74L95.21,168.53M93.22,164.54L92.82,168.32M90.97,164.27L90.44,168.03M88.73,163.91L88.07,167.66M86.51,163.48L85.72,167.20M84.30,162.97L83.38,166.66M82.11,162.39L81.06,166.04M79.94,161.72L78.77,165.34M77.80,160.99L76.50,164.56M75.69,160.17L74.26,163.70M73.60,159.29L72.06,162.76M71.55,158.33L69.88,161.75M69.53,157.30L67.75,160.66M67.55,156.21L65.65,159.50M65.61,155.04L63.59,158.26M63.71,153.80L61.58,156.95M61.85,152.51L59.62,155.58M60.04,151.14L57.70,154.14M58.28,149.72L55.84,152.63M56.57,148.23L54.03,151.05M54.92,146.69L52.28,149.42M53.31,145.08L50.58,147.72M51.77,143.43L48.95,145.97M50.28,141.72L47.37,144.16M48.86,139.96L45.86,142.30M47.49,138.15L44.42,140.38M46.20,136.29L43.05,138.42M44.96,134.39L41.74,136.41M43.79,132.45L40.50,134.35M42.70,130.47L39.34,132.25M41.67,128.45L38.25,130.12M40.71,126.40L37.24,127.94M39.83,124.31L36.30,125.74M39.01,122.20L35.44,123.50M38.28,120.06L34.66,121.23M37.61,117.89L33.96,118.94M37.03,115.70L33.34,116.62M36.52,113.49L32.80,114.28M36.09,111.27L32.34,111.93M35.73,109.03L31.97,109.56M35.46,106.78L31.68,107.18M35.26,104.53L31.47,104.79M35.14,102.26L31.34,102.40M35.10,100.00L31.30,100.00M35.14,97.74L31.34,97.60M35.26,95.47L31.47,95.21M35.46,93.22L31.68,92.82M35.73,90.97L31.97,90.44M36.09,88.73L32.34,88.07M36.52,86.51L32.80,85.72M37.03,84.30L33.34,83.38M37.61,82.11L33.96,81.06M38.28,79.94L34.66,78.77M39.01,77.80L35.44,76.50M39.83,75.69L36.30,74.26M40.71,73.60L37.24,72.06M41.67,71.55L38.25,69.88M42.70,69.53L39.34,67.75M43.79,67.55L40.50,65.65M44.96,65.61L41.74,63.59M46.20,63.71L43.05,61.58M47.49,61.85L44.42,59.62M48.86,60.04L45.86,57.70M50.28,58.28L47.37,55.84M51.77,56.57L48.95,54.03M53.31,54.92L50.58,52.28M54.92,53.31L52.28,50.58M56.57,51.77L54.03,48.95M58.28,50.28L55.84,47.37M60.04,48.86L57.70,45.86M61.85,47.49L59.62,44.42M63.71,46.20L61.58,43.05M65.61,44.96L63.59,41.74M67.55,43.79L65.65,40.50M69.53,42.70L67.75,39.34M71.55,41.67L69.88,38.25M73.60,40.71L72.06,37.24M75.69,39.83L74.26,36.30M77.80,39.01L76.50,35.44M79.94,38.28L78.77,34.66M82.11,37.61L81.06,33.96M84.30,37.03L83.38,33.34M86.51,36.52L85.72,32.80M88.73,36.09L88.07,32.34M90.97,35.73L90.44,31.97M93.22,35.46L92.82,31.68M95.47,35.26L95.21,31.47M97.74,35.14L97.60,31.34M100.00,35.10L100.00,31.30M102.26,35.14L102.40,31.34M104.53,35.26L104.79,31.47M106.78,35.46L107.18,31.68M109.03,35.73L109.56,31.97M111.27,36.09L111.93,32.34M113.49,36.52L114.28,32.80M115.70,37.03L116.62,33.34M117.89,37.61L118.94,33.96M120.06,38.28L121.23,34.66M122.20,39.01L123.50,35.44M124.31,39.83L125.74,36.30M126.40,40.71L127.94,37.24M128.45,41.67L130.12,38.25M130.47,42.70L132.25,39.34M132.45,43.79L134.35,40.50M134.39,44.96L136.41,41.74M136.29,46.20L138.42,43.05M138.15,47.49L140.38,44.42M139.96,48.86L142.30,45.86M141.72,50.28L144.16,47.37M143.43,51.77L145.97,48.95M145.08,53.31L147.72,50.58M146.69,54.92L149.42,52.28M148.23,56.57L151.05,54.03M149.72,58.28L152.63,55.84M151.14,60.04L154.14,57.70M152.51,61.85L155.58,59.62M153.80,63.71L156.95,61.58M155.04,65.61L158.26,63.59M156.21,67.55L159.50,65.65M157.30,69.53L160.66,67.75M158.33,71.55L161.75,69.88M159.29,73.60L162.76,72.06M160.17,75.69L163.70,74.26M160.99,77.80L164.56,76.50M161.72,79.94L165.34,78.77M162.39,82.11L166.04,81.06M162.97,84.30L166.66,83.38M163.48,86.51L167.20,85.72M163.91,88.73L167.66,88.07M164.27,90.97L168.03,90.44M164.54,93.22L168.32,92.82M164.74,95.47L168.53,95.21M164.86,97.74L168.66,97.60\" stroke=\"#4A3508\" stroke-width=\"0.5\"/>\n<g font-family=\"Cinzel, serif\" font-weight=\"700\" font-size=\"9.4\" letter-spacing=\"0.6\">\n<text fill=\"#FFF5CC\" transform=\"translate(0.4 0.5)\"><textPath href=\"#sgTop\" startOffset=\"50%\" text-anchor=\"middle\" textLength=\"152\" lengthAdjust=\"spacing\">CERTIFICATE OF EXCELLENCE</textPath></text>\n<text fill=\"#4A3508\"><textPath href=\"#sgTop\" startOffset=\"50%\" text-anchor=\"middle\" textLength=\"152\" lengthAdjust=\"spacing\">CERTIFICATE OF EXCELLENCE</textPath></text>\n<text fill=\"#FFF5CC\" transform=\"translate(0.4 0.5)\"><textPath href=\"#sgBot\" startOffset=\"50%\" text-anchor=\"middle\" textLength=\"134\" lengthAdjust=\"spacing\">BASIC COURSE COMPLETED</textPath></text>\n<text fill=\"#4A3508\"><textPath href=\"#sgBot\" startOffset=\"50%\" text-anchor=\"middle\" textLength=\"134\" lengthAdjust=\"spacing\">BASIC COURSE COMPLETED</textPath></text>\n</g>\n<g fill=\"#4A3508\"><polygon points=\"22.50,96.60 23.34,98.84 25.73,98.95 23.86,100.44 24.50,102.75 22.50,101.43 20.50,102.75 21.14,100.44 19.27,98.95 21.66,98.84\"/><polygon points=\"177.50,96.60 178.34,98.84 180.73,98.95 178.86,100.44 179.50,102.75 177.50,101.43 175.50,102.75 176.14,100.44 174.27,98.95 176.66,98.84\"/></g>\n<g fill=\"#6B4E0E\"><path d=\"M53.49,95.93 L51.19,87.26 L50.50,78.31 L51.44,69.39 L53.98,60.78 L58.02,52.77\" fill=\"none\" stroke=\"#6B4E0E\" stroke-width=\"0.7\"/><ellipse cx=\"51.04\" cy=\"96.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(285.0 51.04 96.82)\"/><ellipse cx=\"55.93\" cy=\"95.04\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(215.0 55.93 95.04)\"/><ellipse cx=\"48.63\" cy=\"87.69\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(295.4 48.63 87.69)\"/><ellipse cx=\"53.76\" cy=\"86.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(225.4 53.76 86.82)\"/><ellipse cx=\"47.91\" cy=\"78.27\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(305.8 47.91 78.27)\"/><ellipse cx=\"53.10\" cy=\"78.35\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(235.8 53.10 78.35)\"/><ellipse cx=\"48.89\" cy=\"68.88\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(316.2 48.89 68.88)\"/><ellipse cx=\"53.99\" cy=\"69.89\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(246.2 53.99 69.89)\"/><ellipse cx=\"51.56\" cy=\"59.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(326.6 51.56 59.82)\"/><ellipse cx=\"56.39\" cy=\"61.73\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(256.6 56.39 61.73)\"/><ellipse cx=\"55.82\" cy=\"51.39\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(337.0 55.82 51.39)\"/><ellipse cx=\"60.23\" cy=\"54.15\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(267.0 60.23 54.15)\"/><path d=\"M146.51,95.93 L148.81,87.26 L149.50,78.31 L148.56,69.39 L146.02,60.78 L141.98,52.77\" fill=\"none\" stroke=\"#6B4E0E\" stroke-width=\"0.7\"/><ellipse cx=\"148.96\" cy=\"96.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-105.0 148.96 96.82)\"/><ellipse cx=\"144.07\" cy=\"95.04\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-35.0 144.07 95.04)\"/><ellipse cx=\"151.37\" cy=\"87.69\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-115.4 151.37 87.69)\"/><ellipse cx=\"146.24\" cy=\"86.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-45.4 146.24 86.82)\"/><ellipse cx=\"152.09\" cy=\"78.27\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-125.8 152.09 78.27)\"/><ellipse cx=\"146.90\" cy=\"78.35\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-55.8 146.90 78.35)\"/><ellipse cx=\"151.11\" cy=\"68.88\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-136.2 151.11 68.88)\"/><ellipse cx=\"146.01\" cy=\"69.89\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-66.2 146.01 69.89)\"/><ellipse cx=\"148.44\" cy=\"59.82\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-146.6 148.44 59.82)\"/><ellipse cx=\"143.61\" cy=\"61.73\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-76.6 143.61 61.73)\"/><ellipse cx=\"144.18\" cy=\"51.39\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-157.0 144.18 51.39)\"/><ellipse cx=\"139.77\" cy=\"54.15\" rx=\"3.5\" ry=\"1.35\" transform=\"rotate(-87.0 139.77 54.15)\"/></g>\n<g fill=\"#6B4E0E\"><path d=\"M64,147.5 Q100,170 136,147.5\" fill=\"none\" stroke=\"#6B4E0E\" stroke-width=\"0.7\"/><ellipse cx=\"94.26\" cy=\"156.37\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-143.4 94.26 156.37)\"/><ellipse cx=\"93.92\" cy=\"160.55\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-207.4 93.92 160.55)\"/><ellipse cx=\"87.34\" cy=\"155.22\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-136.3 87.34 155.22)\"/><ellipse cx=\"86.49\" cy=\"159.33\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-200.3 86.49 159.33)\"/><ellipse cx=\"80.42\" cy=\"153.21\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-129.7 80.42 153.21)\"/><ellipse cx=\"79.10\" cy=\"157.20\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-193.7 79.10 157.20)\"/><ellipse cx=\"73.50\" cy=\"150.34\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-123.5 73.50 150.34)\"/><ellipse cx=\"71.75\" cy=\"154.16\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-187.5 71.75 154.16)\"/><ellipse cx=\"66.55\" cy=\"146.61\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-117.8 66.55 146.61)\"/><ellipse cx=\"64.44\" cy=\"150.24\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-181.8 64.44 150.24)\"/><ellipse cx=\"106.08\" cy=\"160.55\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(27.4 106.08 160.55)\"/><ellipse cx=\"105.74\" cy=\"156.37\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-36.6 105.74 156.37)\"/><ellipse cx=\"113.51\" cy=\"159.33\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(20.3 113.51 159.33)\"/><ellipse cx=\"112.66\" cy=\"155.22\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-43.7 112.66 155.22)\"/><ellipse cx=\"120.90\" cy=\"157.20\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(13.7 120.90 157.20)\"/><ellipse cx=\"119.58\" cy=\"153.21\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-50.3 119.58 153.21)\"/><ellipse cx=\"128.25\" cy=\"154.16\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(7.5 128.25 154.16)\"/><ellipse cx=\"126.50\" cy=\"150.34\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-56.5 126.50 150.34)\"/><ellipse cx=\"135.56\" cy=\"150.24\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(1.8 135.56 150.24)\"/><ellipse cx=\"133.45\" cy=\"146.61\" rx=\"3.6\" ry=\"1.4\" transform=\"rotate(-62.2 133.45 146.61)\"/></g>\n<polygon points=\"35,129 50,129 50,145.5 35,145.5 40,137.25\" fill=\"url(#sgTail)\"/>\n<polygon points=\"165,129 150,129 150,145.5 165,145.5 160,137.25\" fill=\"url(#sgTail)\"/>\n<polygon points=\"46,140.5 50,145.5 50,140.5\" fill=\"#4A3508\"/>\n<polygon points=\"154,140.5 150,145.5 150,140.5\" fill=\"#4A3508\"/>\n<rect x=\"46\" y=\"123\" width=\"108\" height=\"17.5\" fill=\"url(#sgBanner)\" stroke=\"#5E450B\" stroke-width=\"0.6\"/>\n<line x1=\"48\" y1=\"125.3\" x2=\"152\" y2=\"125.3\" stroke=\"#F4D77B\" stroke-width=\"0.4\"/>\n<line x1=\"48\" y1=\"138.2\" x2=\"152\" y2=\"138.2\" stroke=\"#F4D77B\" stroke-width=\"0.4\"/>\n<text x=\"100\" y=\"136.2\" text-anchor=\"middle\" font-family=\"Cinzel, serif\" font-size=\"12\" font-weight=\"900\" textLength=\"86\" lengthAdjust=\"spacing\" fill=\"#4A3508\" transform=\"translate(0.4 0.5)\">EXCELLENT</text>\n<text x=\"100\" y=\"136.2\" text-anchor=\"middle\" font-family=\"Cinzel, serif\" font-size=\"12\" font-weight=\"900\" textLength=\"86\" lengthAdjust=\"spacing\" fill=\"#FFF3C4\">EXCELLENT</text>\n</svg>";

  PP.toast = function (msg, ms) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(PP._tt); PP._tt = setTimeout(function () { el.classList.remove('on'); }, ms || 2800);
  };
  PP.day = function (s) { s = String(s || ''); var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? m[1] + '. ' + (+m[2]) + '. ' + (+m[3]) + '.' : s; };
  PP.short = function (s) { s = String(s || ''); var m = s.match(/^\d{4}-(\d{2})-(\d{2})/); return m ? (+m[1]) + '/' + (+m[2]) : s; };

  /* ───────── 한 번 눌러 설치 ─────────
     카카오톡 안에서 열면 → 저절로 크롬·사파리로 넘김 (카톡 안에서는 설치가 안 되기 때문)
     안드로이드 크롬 → [설치하기] 한 번 → 휴대폰 설치 창
     아이폰 사파리 → 무엇을 누를지 그림으로 안내 (아이폰은 버튼으로 바로 설치하는 방법이 없음) */
  var UA = navigator.userAgent;
  var ENV = { ios: /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), ipad: /iPad/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    android: /Android/i.test(UA), kakao: /KAKAOTALK/i.test(UA), inapp: /; wv\)|NAVER\(|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|BAND\//i.test(UA), otherIos: /CriOS|FxiOS|EdgiOS/i.test(UA) };
  PP.ENV = ENV;
  function ses(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function loc(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function withInstall() { var u = new URL(location.href); u.searchParams.set('install', '1'); u.hash = ''; return u.href; }
  PP.openOutside = function () {
    var href = withInstall(), u = new URL(href);
    if (ENV.kakao) location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(href);
    else if (ENV.android) location.href = 'intent://' + u.host + u.pathname + u.search + '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(href) + ';end';
  };
  function css() {
    if (document.getElementById('pi-css')) return;
    var st = document.createElement('style'); st.id = 'pi-css';
    st.textContent = '.pi-ov{position:fixed;inset:0;z-index:95;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(43,33,24,.62)}'
      + '.pi-card{position:relative;width:100%;max-width:420px;padding:24px 20px 16px;border-radius:22px;background:#FFFDF7;text-align:center;box-shadow:0 14px 44px rgba(0,0,0,.35);font-family:"Noto Sans KR",system-ui,sans-serif;color:#2B2118}'
      + '.pi-card img{width:80px;height:80px;border-radius:20px;box-shadow:0 4px 14px rgba(0,0,0,.2)}'
      + '.pi-card h2{margin:12px 0 4px;font-size:21px;line-height:1.35;color:#4E352A}.pi-card p{margin:4px 0;font-size:15px;line-height:1.6;color:#5A4A3D}'
      + '.pi-big{display:block;width:100%;min-height:64px;margin-top:16px;border:0;border-radius:16px;background:#4E352A;color:#fff;font:700 19px "Noto Sans KR",system-ui,sans-serif}'
      + '.pi-later{display:block;width:100%;min-height:46px;margin-top:6px;border:0;background:none;color:#7A6A5C;font:15px "Noto Sans KR",system-ui,sans-serif}'
      + '.pi-steps{margin:14px 0 4px;padding:0;list-style:none;text-align:left;display:flex;flex-direction:column;gap:10px}'
      + '.pi-steps li{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;background:#FBF4E4}'
      + '.pi-steps .ic{flex:0 0 44px;height:44px;border-radius:12px;background:#fff;border:1px solid #E9DFC9;display:flex;align-items:center;justify-content:center;color:#0A84FF}'
      + '.pi-steps .ic svg{width:26px;height:26px}.pi-steps b{display:block;font-size:16px;color:#2B2118}.pi-steps small{display:block;margin-top:2px;font-size:13px;color:#7A6A5C}'
      + '.pi-arrow{position:fixed;z-index:96;left:50%;bottom:calc(4px + env(safe-area-inset-bottom));transform:translateX(-50%);font-size:46px;line-height:1;color:#FFC62D;text-shadow:0 2px 6px rgba(0,0,0,.5);animation:pibob 1s ease-in-out infinite}'
      + '.pi-arrow.top{bottom:auto;top:calc(4px + env(safe-area-inset-top));left:auto;right:18px;transform:none;animation-name:pibobu}'
      + '@keyframes pibob{50%{transform:translate(-50%,8px)}}@keyframes pibobu{50%{transform:translateY(-8px)}}'
      + '@media (prefers-reduced-motion:reduce){.pi-arrow{animation:none}}';
    document.head.appendChild(st);
  }
  function overlay(html, arrow) {
    css(); var v = document.createElement('div'); v.className = 'pi-ov'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', '앱 설치');
    v.innerHTML = '<div class="pi-card">' + html + '</div>' + (arrow ? '<div class="pi-arrow' + (ENV.ipad ? ' top' : '') + '" aria-hidden="true">' + (ENV.ipad ? '↑' : '↓') + '</div>' : '');
    document.body.appendChild(v);
    var f = v.querySelector('.pi-big') || v.querySelector('button'); if (f) f.focus();
    v.addEventListener('click', function (e) { if (e.target === v || e.target.closest('[data-pi-x]')) v.remove(); });
    return v;
  }
  // 안드로이드: 한 번 누르면 휴대폰 설치 창
  PP.oneTapInstall = function (o) {
    if (document.querySelector('.pi-ov')) return;
    var v = overlay('<img src="' + o.icon + '" alt=""><h2>' + o.name + ' 앱 설치</h2><p>아래 버튼을 누르고, 뜨는 창에서 <b>[설치]</b>만 누르면 홈 화면에 아이콘이 생겨요.</p>'
      + '<button class="pi-big" type="button">📲 설치하기</button><button class="pi-later" type="button" data-pi-x>나중에</button>');
    v.querySelector('.pi-big').addEventListener('click', function () { v.remove(); o.install(); });
  };
  // 아이폰 사파리: 누를 곳을 그림으로
  var SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5v10h14V11h-1"/></svg>';
  var ADDSQ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  PP.iosGuide = function (o) {
    if (document.querySelector('.pi-ov')) return;
    overlay('<img src="' + o.icon + '" alt=""><h2>아이폰은 두 번만 누르면 돼요</h2><p>사파리에서 홈 화면에 <b>' + o.name + '</b> 아이콘을 추가해요.</p>'
      + '<ol class="pi-steps"><li><span class="ic">' + SHARE + '</span><div><b>① ' + (ENV.ipad ? '위쪽' : '아래쪽') + ' [공유] 버튼</b><small>안 보이면 [⋯] 버튼 → [공유]</small></div></li>'
      + '<li><span class="ic">' + ADDSQ + '</span><div><b>② [홈 화면에 추가] → [추가]</b><small>목록을 조금 올리면 있어요</small></div></li></ol>'
      + '<button class="pi-later" type="button" data-pi-x>알겠어요</button>', true);
  };
  // 앱을 열 때 한 번: 설치 안 된 브라우저면 알맞은 방법으로 안내
  PP.autoInstall = function (o) {
    if (o.standalone()) return;
    var forced = /[?&]install=1/.test(location.search);
    if ((ENV.kakao || (ENV.android && ENV.inapp)) && !ses('pp-kx')) {
      ses('pp-kx', '1'); PP.openOutside();
      setTimeout(function () { if (!document.hidden) o.guide(); }, 2500);
      return;
    }
    var n = +(loc('pp-ia-n') || 0);
    if (ses('pp-ia') || (!forced && n >= 3)) return;
    ses('pp-ia', '1'); loc('pp-ia-n', String(n + 1));
    if (ENV.ios) { setTimeout(function () { if (ENV.inapp || ENV.otherIos || ENV.kakao) o.guide(); else PP.iosGuide(o); }, 900); return; }
    var t0 = Date.now();
    (function wait() { if (o.evt()) return PP.oneTapInstall(o); if (Date.now() - t0 < 6000) setTimeout(wait, 300); else if (forced) o.guide(); })();
  };
})();
