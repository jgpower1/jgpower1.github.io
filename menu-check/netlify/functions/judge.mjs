// 메뉴 퀄리티 셀프점검 — AI 판정 함수 (/api/judge)
// Netlify AI Gateway가 함수 실행 때 넣어 주는 ANTHROPIC_API_KEY · ANTHROPIC_BASE_URL로 Claude를 부른다.
// 따로 API 키를 넣을 필요가 없고, 사용량은 Netlify 크레딧에서 빠진다.
// 패키지를 설치하지 않으려고(이 폴더는 GitHub Pages에서도 그대로 보이는 정적 사이트) SDK 대신 같은 주소로 직접 요청한다.

const PREFIX = 'bhc치킨 메뉴 퀄리티 검수';            // 앱이 보내는 판정 요청만 받는다
const MODELS = { fast: 'claude-haiku-5-5', careful: 'claude-sonnet-5-5' };
const SYSTEM = '너는 bhc치킨 가맹교육팀의 메뉴 퀄리티 검수관이다. 사진에서 실제로 보이는 것만 근거로 판정하고, 요청한 형식의 JSON 하나만 출력한다.';
// 이 사이트 말고는 교육게임 앱(jgpower1.github.io) 안의 메뉴 퀄리티 체크만 부를 수 있다 (나중에 게임 앱에 편입할 때 쓰려고)
const OTHER_ORIGINS = ['https://jgpower1.github.io'];

export default async (req) => {
  const origin = req.headers.get('origin');
  const sameHost = (() => { try { return !!origin && new URL(origin).host === new URL(req.url).host; } catch (e) { return false; } })();
  const cors = origin && OTHER_ORIGINS.includes(origin)
    ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' }
    : {};
  const headers = { 'cache-control': 'no-store', ...cors };
  const bad = (status, error) => Response.json({ ok: false, error }, { status, headers });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });

  const key = Netlify.env.get('ANTHROPIC_API_KEY');
  const base = (Netlify.env.get('ANTHROPIC_BASE_URL') || 'https://api.anthropic.com').replace(/\/+$/, '');

  // 앱이 처음 열릴 때 AI 판정을 쓸 수 있는지 확인한다
  if (req.method === 'GET') return Response.json({ ok: true, ready: !!key, v: 1 }, { headers });
  if (req.method !== 'POST') return bad(405, 'method');
  if (!key) return bad(503, 'not ready');

  // 다른 사이트에서 이 함수를 부르지 못하게
  if (origin && !sameHost && !cors['access-control-allow-origin']) return bad(403, 'origin');

  let body;
  try { body = await req.json(); } catch (e) { return bad(400, 'bad json'); }
  const prompt = String((body && body.prompt) || '');
  const images = Array.isArray(body && body.images) ? body.images : [];
  if (!prompt.startsWith(PREFIX) || prompt.length > 6000) return bad(400, 'prompt');
  if (images.length < 1 || images.length > 3) return bad(400, 'images');
  for (const d of images) {
    if (typeof d !== 'string' || d.length > 1600000 || !/^[A-Za-z0-9+/]/.test(d)) return bad(400, 'images');
  }

  const mode = body.mode === 'careful' ? 'careful' : 'fast';
  const model = Netlify.env.get(mode === 'careful' ? 'AI_MODEL_CAREFUL' : 'AI_MODEL_FAST') || MODELS[mode];
  const url = /\/v1$/.test(base) ? base + '/messages' : base + '/v1/messages';
  const t0 = Date.now();

  let r, j;
  try {
    r = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model,
        max_tokens: 900,
        system: SYSTEM,
        messages: [{
          role: 'user',
          content: [
            ...images.map((data) => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } })),
            { type: 'text', text: prompt }
          ]
        }]
      })
    });
    j = await r.json().catch(() => null);
  } catch (e) {
    return bad(502, 'upstream');
  }
  if (!r.ok) {
    const type = (j && j.error && j.error.type) || 'upstream ' + r.status;
    return bad(r.status === 429 ? 429 : 502, type);
  }
  const text = ((j && j.content) || []).filter((c) => c.type === 'text').map((c) => c.text).join('');
  return Response.json({ ok: true, text, model: j.model, ms: Date.now() - t0, usage: j.usage }, { headers });
};

export const config = {
  path: '/api/judge',
  method: ['GET', 'POST', 'OPTIONS'],
  // 한 사람(IP)이 1분에 20번 넘게 부르면 잠시 막는다 (크레딧 보호)
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 20 }
};
