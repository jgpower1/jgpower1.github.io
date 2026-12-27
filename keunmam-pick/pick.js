/* 메뉴 PICK 공통 엔진 (made by J.G). 메뉴와 문구는 data.js에서 고칩니다. */
{
const C=PICK,{M,Q,SD,SR,LUCK,STAFF,SUBS,HEAT,T}=C,by=Object.fromEntries(M.map(x=>[x.id,x]));
const $=s=>document.querySelector(s),app=$('#app'),won=n=>n.toLocaleString('ko-KR')+'원';
const ic={sun:'<circle cx="24" cy="24" r="8"/><path d="M24 5v5M24 38v5M5 24h5M38 24h5M11 11l3 3M34 34l3 3M37 11l-3 3M14 34l-3 3"/>',moon:'<path d="M36 29A15 15 0 0 1 20 11a14 14 0 1 0 16 18zM30 9h8l-8 9h8"/>',bolt:'<path d="M27 5L12 27h11l-3 16 16-23H25z"/>',bowl:'<path d="M6 23h36c0 10-7 17-18 17S6 33 6 23zM17 16c-3-4 3-5 0-9M25 16c-3-4 3-5 0-9M33 16c-3-4 3-5 0-9"/>',cup:'<path d="M9 19h24v11a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 30zM33 22h4a5 5 0 0 1 0 11h-4M17 13c-2-3 2-4 0-7M25 13c-2-3 2-4 0-7"/>',star:'<path d="M24 5l6 12 13 2-9.5 9 2.3 13L24 35l-11.8 6 2.3-13L5 19l13-2z"/>',snow:'<path d="M24 5v38M8 14l32 20M40 14L8 34M19 8l5 5 5-5M19 40l5-5 5 5"/>'};
const fresh=()=>({v:'home',i:0,a:{},r:null,rk:[],part:null,add:[],f:'all',wc:null,st:null,from:''});
let S=fresh(),talk=false,big=false,bip=window.__bip||null;
const heat=x=>`<span class="heat h${x.heat}">${HEAT[x.heat]}</span>`,nw=x=>x.nw?' <span class="new">NEW</span>':'';
const pic=(x,l)=>`<span class="ph"><img src="img/${x.id}${l?'':'_s'}.webp" alt="" class="${x.lo?'lo':''}"></span>`;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const opt=(x,k)=>x.p.find(o=>o[0]===k)||x.p[0];

function rank(a){
  const near=(s,v)=>{const k=s.split(' ').indexOf(v);return k<0?0:3-k*.5};
  // 맛이 가장 중요하고, 기분과 나이대는 순서를 정하는 데 씁니다. 약간의 무작위로 할 때마다 다른 후보도 나옵니다.
  const sc=x=>{let s=x.t[a.taste]?x.t[a.taste]*8+Math.random()*4:-99;
    s+=near(x.m,a.mood)+near(x.a,a.age);if(a.age==='family')s-=x.heat*4;return s+C.fit(x,a)};
  return M.map(x=>[sc(x),x.id]).sort((p,q)=>q[0]-p[0]).map(p=>p[1]);
}
function say(t){if(!talk||!window.speechSynthesis)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.95;gainTo(DUCK);u.onend=u.onerror=()=>gainTo(VOL);speechSynthesis.speak(u)}catch(e){}}
const road=(n,tot,h,p)=>`<div class="route" aria-hidden="true"><i></i><b>도착</b><img src="img/${C.guide.move}.webp" alt="" style="left:${7+n/tot*76}%"></div><div class="board"><h2 tabindex="-1">${h}</h2><p>${p}</p></div>`;
const duo=(a,k)=>`<div class="duel">${a.map(id=>{const x=by[id];return `<button ${k}="${id}">${pic(x)}<span><strong>${x.n}</strong><em>${x.e}</em><span>${heat(x)}${nw(x)}</span></span></button>`}).join('')}</div>`;
const order=x=>[x.n+(opt(x,S.part)[2]?' '+opt(x,S.part)[2]:''),...S.add.map(k=>SD[k][4]||SD[k][0]+' 하나')].join(', ')+' 주세요';
const pin='<svg viewBox="0 0 44 56" aria-hidden="true"><path d="M22 54C10 38 3 30 3 20a19 19 0 0 1 38 0c0 10-7 18-19 34z" fill="var(--red)"/><circle cx="22" cy="20" r="8" fill="#fff"/></svg>';

const V={
home:()=>C.home?C.home():`<section class="duo"><div class="a"><h1 tabindex="-1">${C.title}</h1><p>${C.subtitle}</p><div class="scene"><img class="me" src="img/${C.guide.home}.webp" alt="${C.guide.alt}"><div class="goal">${pin}<img src="img/${C.goal}_s.webp" alt=""></div></div></div>
<div class="b"><h2>${C.lead[0]}</h2><p>${C.lead[1]}</p><button class="btn hot" data-go="quiz">안내 시작</button><div class="two"><button class="btn" data-go="cup">맛 월드컵</button><button class="btn" data-go="menu">메뉴 한눈에</button></div></div></section>
<button class="inst" id="inst" data-inst hidden><b>홈 화면에 앱으로 두기</b><span>설치</span></button>`,
quiz(){const q=Q[S.i];return road(S.i,5,q.h,q.g)+`<div class="opts ${q.o[0][3]?'':'pg'}">${q.o.map(o=>`<button class="sign" data-pick="${o[0]}">${ic[o[3]]?`<svg viewBox="0 0 48 48" aria-hidden="true">${ic[o[3]]}</svg>`:o[3]?pic(by[o[3]]):''}<span><strong>${o[1]}</strong><small>${o[2]}</small></span></button>`).join('')}</div>`},
duel:()=>road(4,5,'마지막 갈림길이에요','더 끌리는 쪽을 누르세요.')+duo(S.rk.slice(0,2),'data-win'),
cup(){const w=S.wc,n=w.cur.length;return road(w.done,7,n===2?'결승전이에요':`${n}강 ${w.k/2+1}번째 대결`,'더 먹고 싶은 쪽을 누르세요.')+duo(w.cur.slice(w.k,w.k+2),'data-cup')},
result(){const x=by[S.r],o=opt(x,S.part),L=LUCK[S.a.mood||'none'],tk=S.a.taste||Object.entries(x.t).sort((a,b)=>b[1]-a[1])[0][0],sd=x.s||SR[tk];
  const tot=o[3]+S.add.reduce((s,k)=>s+SD[k][2],0),len=Math.max(...x.n.split(' ').map(w=>w.length));
  return `<article class="res"><div class="arr"><span class="hi"><img src="img/${C.guide.done}.webp" alt="" class="${C.guide.round?'r':''}">${S.from==='menu'?'이런 메뉴예요':'목적지에 도착했습니다!'}</span><div class="food"><img class="${x.lo?'lo':''}" src="img/${x.id}.webp" alt="${x.n} 사진"></div></div>
<div class="nm"><h2 tabindex="-1" style="--n:${Math.min(23,80/len*C.wide,150/x.n.replace(/ /g,'').length*C.wide).toFixed(1)}vw">${x.n}</h2><p>${x.e}</p>${heat(x)}${nw(x)}</div>
<div class="box"><p>${x.d}</p>${x.p.length>1?`<div class="seg">${x.p.map(p=>`<button data-part="${p[0]}" aria-pressed="${p===o}">${p[1]}<br>${won(p[3])}</button>`).join('')}</div>`:''}</div>
<div class="box"><h3>${x.st||'같이 드시면 좋아요'}</h3>${sd.map(k=>`<button class="side" data-side="${k}" aria-pressed="${S.add.includes(k)}"><b>${SD[k][0]}<small>${SD[k][1]}</small></b><u>${SD[k][3]?'+':''}${won(SD[k][2])}</u></button>`).join('')}</div>
<div class="box"><h3>주문할 때 이렇게 말씀하세요</h3><p class="say">“${order(x)}”</p><div class="sum"><span>예상 금액</span><b>${won(tot)}</b></div><button class="btn go wide" data-copy="say">주문 문구 복사</button><button class="btn wide plain" data-copy="name">메뉴 이름 복사 (배달앱 검색용)</button></div>
${S.from==='menu'?'':`<div class="box luck"><h3>${C.luckTitle}</h3><p>${L[0]}</p><dl><dt>행운의 맛</dt><dd>${T[tk]}</dd><dt>행운의 짝꿍</dt><dd>${SD[sd[0]][0]}</dd><dt>피할 것</dt><dd>${L[1]}</dd></dl></div>`}</article>
<div class="acts">${S.from==='quiz'?'<button class="btn" data-next>다른 길로 안내</button>':S.from==='menu'?'<button class="btn" data-go="menu">메뉴로 돌아가기</button>':'<button class="btn" data-go="cup">월드컵 다시</button>'}<button class="btn" data-go="quiz">${S.from==='menu'?'30초 추천 받기':'처음부터 다시'}</button>${C.site?`<a class="btn wide" href="${C.site[1]}" target="_blank" rel="noopener">${C.site[0]}</a>`:''}</div>
<p class="note">${C.note}</p>`},
menu(){const l=M.filter(x=>S.f==='all'||(x.t[S.f]||0)>=2);
  return `<div class="board" style="margin-bottom:14px"><h2 tabindex="-1">맛으로 찾는 메뉴</h2><p>원하는 맛을 누르세요.</p></div><div class="chips">${[['all','전체'],...Object.entries(T)].map(([k,v])=>`<button data-f="${k}" aria-pressed="${S.f===k}">${v}</button>`).join('')}</div>
<div class="list">${l.map(x=>`<button class="row" data-see="${x.id}">${pic(x)}<span><strong>${x.n}</strong>${x.e}<b>${won(x.p[0][3])}${x.p.length>1?'부터':''}</b>${heat(x)}${nw(x)}</span></button>`).join('')}</div>
${SUBS.map(([h,r,n])=>`<section class="sub"><h3>${h}</h3>${n?`<p>${n}</p>`:''}<ul>${r.map(i=>`<li><span>${i[0]}</span><b>${typeof i[1]==='number'?won(i[1]):i[1]}</b></li>`).join('')}</ul></section>`).join('')}
<p class="note">${C.note}</p><button class="btn wide" data-go="staff" style="margin-top:10px">직원용 응대 연습</button>`},
staff(){const s=S.st;if(s.i>=s.q.length){const p=s.ok*20;return `<p class="mk">made by J.G</p><div class="board"><h2 tabindex="-1">응대 연습 결과</h2><p>5문제를 모두 풀었어요.</p></div><div class="fb"><p class="score">${p}점</p><p style="text-align:center;font-weight:700">${p===100?'완벽해요! 오늘 바로 손님께 안내해 보세요.':p>=60?'잘하셨어요. 한 번 더 하면 만점이에요.':'메뉴판의 쉬운 이름을 보고 다시 도전해 보세요.'}</p><button class="btn go" data-go="staff">다시 연습하기</button><button class="btn plain" data-go="menu">메뉴 한눈에 보기</button></div>`}
  const q=STAFF[s.q[s.i]];return `<p class="mk">made by J.G</p><div class="board"><p>손님이 이렇게 물어요 (${s.i+1}/5)</p><h2 tabindex="-1">“${q[0]}”</h2></div>${s.p?`<div class="fb"><h3>${s.p===q[1]?'정답이에요! +20점':`정답은 ‘${by[q[1]].n}’입니다`}</h3><p>이렇게 말해 보세요.</p><p class="say">“${q[3]}”</p><button class="btn go" data-nq>${s.i<4?'다음 손님':'결과 보기'}</button></div>`:`<div class="list q">${s.o.map(k=>`<button class="row" data-ans="${k}">${pic(by[k])}<span><strong>${by[k].n}</strong></span></button>`).join('')}</div>`}`}
};
function draw(top=true){app.className='v-'+S.v;document.body.dataset.v=S.v;app.innerHTML=V[S.v]();const b=$('#back'),h=S.v==='home';b.textContent=S.v==='quiz'&&S.i>0||S.v==='duel'?'이전':'처음으로';b.hidden=h;$('#brand').hidden=!h;instShow();
  if(top){scrollTo(0,0);app.querySelector('h1,h2')?.focus({preventScroll:true});voiceNow()}}
function voiceNow(){const x=by[S.r];say(S.v==='home'?C.hello:S.v==='quiz'?Q[S.i].g+' '+Q[S.i].h:S.v==='result'?`목적지에 도착했습니다. ${x.n}, ${x.e} 입니다.`:app.querySelector('h2')?.textContent||'')}
function go(v){const f=S.f;S=fresh();S.v=v;if(v==='menu')S.f=f;
  if(v==='cup')S.wc={cur:shuf(M.filter(x=>!x.nocup).map(x=>x.id)).slice(0,8),k:0,win:[],done:0};
  if(v==='staff'){S.st={q:shuf(STAFF.map((_,i)=>i)).slice(0,5),i:0,ok:0,p:null};S.st.o=shuf(STAFF[S.st.q[0]][2])}
  const h=v==='menu'||v==='staff'?'#'+v:'';if(location.hash!==h)try{history.replaceState(null,'',h||location.pathname+location.search)}catch(e){}
  draw()}
function arrive(id,from){S.r=id;S.from=from;S.v='result';S.add=[];S.part=C.pickOpt(by[id],S.a);draw()}
function setBig(b){big=b;document.documentElement.classList.toggle('big',b);$('#big').setAttribute('aria-pressed',b)}
const keep=(s,d)=>{draw(false);app.querySelector(`[data-${s}="${d}"]`)?.focus({preventScroll:true})};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.go)go(d.go);
  else if(d.pick){S.a[Q[S.i].k]=d.pick;if(d.pick==='senior')setBig(true);if(S.i<3){S.i++;draw()}else{S.rk=rank(S.a);S.v='duel';draw()}}
  else if(d.win){S.rk=[d.win,...S.rk.filter(k=>k!==d.win)];arrive(d.win,'quiz')}
  else if('next'in d){const p=S.rk.filter(k=>by[k].t[S.a.taste]);arrive(p[(p.indexOf(S.r)+1)%p.length],'quiz')}
  else if(d.cup){const w=S.wc;w.win.push(d.cup);w.k+=2;w.done++;if(w.k>=w.cur.length){w.cur=w.win;w.win=[];w.k=0}if(w.cur.length===1)arrive(w.cur[0],'cup');else draw()}
  else if(d.part){S.part=d.part;keep('part',d.part)}
  else if(d.side){const g=SD[d.side][3];S.add=S.add.includes(d.side)?S.add.filter(k=>k!==d.side):[...S.add.filter(k=>!g||SD[k][3]!==g),d.side];keep('side',d.side)}
  else if(d.f){S.f=d.f;keep('f',d.f)}
  else if(d.see)arrive(d.see,'menu');
  else if(d.ans){S.st.p=d.ans;if(d.ans===STAFF[S.st.q[S.st.i]][1])S.st.ok++;draw()}
  else if('nq'in d){const s=S.st;s.i++;s.p=null;if(s.i<5)s.o=shuf(STAFF[s.q[s.i]][2]);draw()}
  else if(d.copy){const t=d.copy==='say'?order(by[S.r]):by[S.r].n;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>b.textContent='복사했어요',()=>b.textContent='글자를 길게 눌러 복사해 주세요')}
  else if('inst'in d)install()
});
$('#back').onclick=()=>{if(S.v==='duel'){S.v='quiz';S.i=3;draw()}else if(S.v==='quiz'&&S.i>0){S.i--;draw()}else go('home')};
$('#big').onclick=()=>setBig(!big);
$('#voice').onclick=()=>{talk=!talk;$('#voice').setAttribute('aria-pressed',talk);if(talk)voiceNow();else{window.speechSynthesis?.cancel();gainTo(VOL)}};

// 배경음: 휴대폰은 첫 터치 전에는 소리를 낼 수 없어서, 처음 누를 때 작게 시작합니다.
// 아이폰은 음량 조절이 소리 장치(Web Audio)로만 되므로 그쪽을 먼저 씁니다. 음성 안내가 나올 때는 더 작게 줄입니다.
const VOL=.55,DUCK=.15,bgm=new Audio('bgm.mp3'),mb=$('#bgm');bgm.loop=true;bgm.preload='none';
let music=true,ctx=null,gain=null;try{music=localStorage.getItem('pick-bgm')!=='off'}catch(e){}
function gainTo(v){if(gain)gain.gain.setTargetAtTime(v,ctx.currentTime,.2);else bgm.volume=v}
function play(){if(!music||document.hidden)return;
  try{if(!ctx&&window.AudioContext){ctx=new AudioContext();gain=ctx.createGain();gain.gain.value=VOL;ctx.createMediaElementSource(bgm).connect(gain).connect(ctx.destination)}if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){ctx=gain=null;bgm.volume=VOL}
  if(!gain)bgm.volume=VOL;bgm.play().catch(()=>{})}
mb.setAttribute('aria-pressed',music);
mb.onclick=()=>{music=!music;mb.setAttribute('aria-pressed',music);try{localStorage.setItem('pick-bgm',music?'on':'off')}catch(e){}music?play():bgm.pause()};
addEventListener('click',e=>{if(!e.target.closest('#bgm'))play()},true);
addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')play()},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)bgm.pause();else if(!bgm.paused||bgm.currentTime>0)play()});
if(!window.speechSynthesis)$('#voice').hidden=true;

// 앱 설치: 공개 주소(github.io)에서만. 안드로이드는 버튼 한 번, 아이폰은 방법 안내, 카톡 안에서는 바깥 브라우저로.
const live=/\.github\.io$/.test(location.hostname),ua=navigator.userAgent,ios=/iPhone|iPad/.test(ua),kakao=/KAKAOTALK/i.test(ua);
const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone;
function instShow(){const b=$('#inst');if(b)b.hidden=!live||alone()||!(bip||/Mobi|Android/.test(ua))}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;instShow()});addEventListener('appinstalled',()=>{bip=null;const b=$('#inst');if(b)b.hidden=true});
function install(){if(bip){bip.prompt();return}
  if(kakao){location.href='kakaotalk://web/openExternal?url='+encodeURIComponent(location.href);return}
  $('#howto').innerHTML=(ios?['화면 아래 <b>공유</b> 버튼(네모에서 화살표가 나온 모양)을 누르세요','<b>홈 화면에 추가</b>를 누르세요','오른쪽 위 <b>추가</b>를 누르면 끝!']:['브라우저의 <b>메뉴</b> 버튼(점 세 개 또는 줄 세 개)을 누르세요','<b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누르세요','<b>설치</b>를 누르면 끝!']).map(t=>`<li>${t}</li>`).join('');$('#dlg').showModal()}
$('#dlgx').onclick=()=>$('#dlg').close();
if(live&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

addEventListener('hashchange',()=>{const h=location.hash.slice(1);if((h==='menu'||h==='staff')&&S.v!==h)go(h)});
const start=d=>{if(d&&d.S&&V[d.S.v]){S=d.S;setBig(!!d.big);draw()}else{const h=location.hash.slice(1);go(h==='menu'||h==='staff'?h:'home')}};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,big}));hot?.ready?hot.ready(start):start(hot?.data);
PICK.rank=rank;
}
