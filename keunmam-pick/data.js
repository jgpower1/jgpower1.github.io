/* 큰맘할매순대국 메뉴 자료 (보내주신 A3 메뉴판 기준). 메뉴·가격·문구가 바뀌면 이 파일만 고치면 됩니다.
   n 메뉴 이름 / e 쉬운 이름 / d 설명 / p 구성 [키, 이름, 주문할 때 말, 가격] / heat 0 안 매움 1 살짝 2 얼큰
   t 맛 점수 / m 어울리는 기분 / a 어울리는 나이대 / g 나눠 먹는 메뉴 / s 추천 곁들임 / lo 작은 사진 */
const one=w=>[['b','한 그릇','하나',w]],ml=(m,l)=>[['m','중','중 하나',m],['l','대','대 하나',l]];
const PICK={
title:'<span>큰맘을</span><span><i>PICK</i>해줘!</span>',subtitle:'큰맘 맛의 내비게이션',lead:['뭐 먹을지 고민되세요?','큰맘이 30초 만에 안내할게요.'],hello:'큰맘을 픽해줘! 안내 시작을 눌러 주세요.',
home:()=>`<section class="kh">
<div class="kl"><h1 tabindex="-1">큰맘을<br>PICK해줘!</h1><hr><p class="en">MENU NAVIGATION</p><p class="tx">뭐 먹을지 고민되세요?<br>큰맘이 30초 만에 안내할게요.</p>
<button class="btn go" data-go="quiz">안내 시작</button><div class="two"><button class="btn ln" data-go="cup">맛 월드컵</button><button class="btn ln" data-go="menu">메뉴 한눈에</button></div></div>
<div class="kc"><img src="img/logo_v.webp" alt="큰맘할매순대국"></div>
<div class="kr"><div class="in"><p class="h">기분과 입맛만 고르면<br>오늘의 한 그릇까지</p><hr><p class="en">NAVIGATION</p></div><img class="bowl" src="img/tomato.webp" alt=""><img class="me" src="img/k_guide.webp" alt="길을 안내하는 큰맘할매순대국 캐릭터"></div></section>
<button class="inst" id="inst" data-inst hidden><b>홈 화면에 앱으로 두기</b><span>설치</span></button>`,
guide:{home:'k_guide',move:'k_guide_s',done:'k_head',round:1,alt:'길을 안내하는 큰맘할매순대국 캐릭터'},goal:'sundae',wide:1,site:null,
luckTitle:'재미로 보는 오늘의 밥상 운세',note:'가격은 메뉴판 기준이며 매장과 배달앱에 따라 다를 수 있어요. 알레르기가 있으면 주문 전에 매장에 확인해 주세요. 메뉴 사진은 연출된 이미지입니다.',
HEAT:['안 매운 편','살짝 얼큰','얼큰해요'],
T:{clear:'담백한 국물',hot:'얼큰한 국물',hang:'속풀이 해장',meat:'든든한 고기',share:'철판·전골·안주',new:'신메뉴'},
fit:(x,a)=>a.part==='one'?(x.g?-7:0):a.part==='many'?(x.g?7:0):0,
pickOpt:(x,a)=>a.part==='many'&&x.p.some(o=>o[0]==='l')?'l':x.p[0][0],
Q:[
{k:'mood',h:'오늘 기분은 어때요?',g:'출발할게요! 오늘 기분부터 알려 주세요.',o:[['cold','으슬으슬해요','뜨끈하게요','snow'],['tired','기운이 없어요','몸보신이 필요해요','moon'],['hang','속이 허해요','속풀이가 필요해요','cup'],['hungry','배고파요','든든하게요','bowl'],['happy','신나요','한잔하고 싶어요','sun'],['new','심심해요','새로운 게 좋아요','star']]},
{k:'age',h:'누가 드시나요?',g:'좋아요! 드시는 분에 맞춰 길을 찾을게요.',o:[['young','10·20대','친구, 연인과'],['mid','30·40대','점심, 퇴근 후'],['senior','50·60대 이상','큰 글씨로 보여 드려요'],['family','아이와 온 가족','덜 매운 쪽으로 안내해요']]},
{k:'taste',h:'어떤 맛이 당기세요?',g:'전방에 맛 갈림길! 사진 보고 고르세요.',o:[['clear','담백한 국물','뽀얗고 순해요','suyuk'],['hot','얼큰한 국물','빨갛고 칼칼해요','keunmam'],['hang','속풀이 해장','시원하게 풀어요','hwangtae'],['meat','든든한 고기','씹는 맛이 좋아요','bossam'],['share','철판·전골','나눠 먹기 좋아요','garlic'],['new','신메뉴','새로 나왔어요','tomato']]},
{k:'part',h:'몇 분이 드세요?',g:'거의 다 왔어요. 인원에 맞춰 안내할게요.',o:[['one','혼자','한 그릇 든든하게'],['two','둘이서','식사도 안주도'],['many','셋 이상','나눠 먹기 좋게'],['any','아직 몰라요','다 좋아요']]}],
M:[
{id:'tomato',nw:1,n:'큰맘 해장 토마토 순대국',e:'토마토 넣은 새콤 얼큰한 순대국',d:'토마토를 넣어 더 깊고 이색적인 해장 순대국이에요.',p:one(12000),heat:1,t:{new:3,hang:3,hot:2},m:'new hang',a:'young mid'},
{id:'jeyuk',lo:1,nw:1,nocup:1,n:'큰맘 제육볶음',e:'매콤달콤한 돼지고기 볶음',d:'순대국에 곁들이거나 밥반찬으로 좋은 새 메뉴예요.',p:one(9500),heat:1,t:{new:3,meat:3},m:'hungry new',a:'young mid family',s:['rice','sundaeadd']},
{id:'ojing',nw:1,g:1,n:'순대 오징어 철판볶음',e:'오징어와 순대를 매콤달콤하게',d:'오징어와 순대를 한 번에 즐기는 철판볶음이에요.',p:ml(28000,39000),heat:2,t:{share:3,new:3},m:'happy new',a:'young mid',s:['fried','ramen','sundaeadd']},
{id:'sundae',n:'순대국',e:'뽀얗고 담백한 기본 순대국',d:'큰맘의 대표 메뉴. 순대만, 고기만으로도 주문할 수 있어요. 모둠에는 순대, 머릿고기, 모둠내장이 들어가요.',p:[['b','기본','기본 하나',9000],['a','모둠','모둠 하나',10000],['l','특 (큰 그릇)','특 하나',11000]],heat:0,t:{clear:3,meat:1,hang:1},m:'cold hungry',a:'senior mid family'},
{id:'keunmam',n:'큰맘순대국',e:'빨갛고 얼큰한 순대국',d:'순대국의 얼큰한 버전. 순대만, 고기만으로도 주문할 수 있어요. 모둠에는 순대, 머릿고기, 모둠내장이 들어가요.',p:[['b','기본','기본 하나',10000],['a','모둠','모둠 하나',11000],['l','특 (큰 그릇)','특 하나',12000]],heat:2,t:{hot:3,hang:2},m:'cold hang',a:'mid senior'},
{id:'siraegi',lo:1,n:'시래기순대국',e:'구수한 시래기 순대국',d:'시래기를 넣어 국물이 구수해요.',p:one(11000),heat:1,t:{hang:3,clear:1,hot:1},m:'cold tired',a:'senior mid'},
{id:'suyuk',lo:1,n:'수육국밥',e:'고기 듬뿍 맑은 국밥',d:'삶은 돼지고기와 부추를 올린 국밥이에요.',p:one(9000),heat:0,t:{clear:3,meat:2},m:'hungry cold',a:'mid young family'},
{id:'bossam',lo:1,n:'보쌈정식',e:'보쌈 고기에 국물과 밥까지',d:'오겹살보쌈, 순대국 육수, 밥, 반찬이 한 상에 나와요.',p:[['b','한 상','하나',12000]],heat:0,t:{meat:3},m:'hungry happy',a:'family senior mid',s:['jeyuk','rice']},
{id:'seonji',lo:1,n:'양선지해장국',e:'양과 선지가 든 해장국',d:'소 양과 선지가 듬뿍 들어 속풀이에 좋아요.',p:one(12000),heat:1,t:{hang:3,hot:1},m:'hang tired',a:'senior mid',s:['seonjiadd','setb','jeyuk']},
{id:'naejang',lo:1,n:'큰맘내장국밥',e:'얼큰한 돼지내장 국밥',d:'쫄깃한 내장을 얼큰하게 끓였어요.',p:one(11000),heat:2,t:{hot:3},m:'cold hang',a:'mid senior'},
{id:'ppyeo',lo:1,n:'뼈해장국',e:'살 발라 먹는 얼큰한 뼈 국물',d:'돼지 등뼈의 살을 발라 먹는 해장국이에요. 뼈 추가도 돼요.',p:one(10000),heat:1,t:{hang:3,hot:2,meat:2},m:'hungry hang',a:'mid young',s:['boneadd','setb','jeyuk']},
{id:'samgye',lo:1,n:'누룽지 녹두 삼계탕',e:'누룽지와 녹두 넣은 닭 한 마리',d:'구수한 누룽지와 녹두를 넣은 보양식이에요.',p:one(16000),heat:0,t:{clear:3,meat:3},m:'tired cold',a:'senior family'},
{id:'hwangtae',lo:1,n:'황태해장국',e:'맑고 시원한 황태 국물',d:'맵지 않고 시원한 해장국이에요.',p:one(8000),heat:0,t:{clear:3,hang:3},m:'hang tired',a:'senior family mid'},
{id:'sonaejang',lo:1,n:'소내장탕',e:'얼큰한 소내장 국물',d:'소내장을 넣어 진하게 끓였어요.',p:one(11000),heat:2,t:{hot:3,hang:1},m:'hang cold',a:'senior mid'},
{id:'galbi',lo:1,n:'소갈비탕',e:'맑은 국물에 소갈비',d:'소갈비를 넣은 맑고 든든한 탕이에요.',p:one(13000),heat:0,t:{clear:3,meat:3},m:'tired happy',a:'family senior'},
{id:'kimchi',lo:1,n:'돼지고기김치찜',e:'푹 익힌 김치와 돼지고기',d:'밥 한 공기가 금방 없어지는 김치찜이에요.',p:one(10000),heat:1,t:{meat:3,hot:2},m:'hungry happy',a:'young mid family'},
{id:'baek',g:1,n:'부추 백순대 철판볶음',e:'안 매운 하얀 순대볶음',d:'부추를 넣어 담백하게 볶고 양념장에 찍어 먹어요.',p:ml(25000,36000),heat:0,t:{share:3},m:'happy cold',a:'family senior',s:['fried','ramen','sundaeadd']},
{id:'garlic',g:1,n:'통마늘 양념 순대 철판볶음',e:'통마늘 넣은 매콤한 순대볶음',d:'통마늘과 특제 양념으로 볶았어요.',p:ml(25000,36000),heat:2,t:{share:3},m:'happy hungry',a:'mid senior young',s:['fried','ramen','sundaeadd']},
{id:'modumsuyuk',g:1,n:'순대모둠수육',e:'순대와 수육을 한 접시에',d:'순대와 삶은 돼지고기를 푸짐하게 담았어요.',p:[['b','한 접시','하나',25000]],heat:0,t:{share:3,meat:2},m:'happy cold',a:'senior family',s:['ramen','rice']},
{id:'jeongol',g:1,n:'순대소곱창전골',e:'순대와 소곱창 얼큰한 전골',d:'순대, 소곱창, 버섯, 채소를 끓여 가며 먹어요.',p:[['b','한 냄비','하나',28000]],heat:2,t:{share:3,hot:2},m:'cold happy',a:'mid senior',s:['ramen','fried','rice']},
{id:'modum',nocup:1,n:'모둠순대',e:'두 가지 순대를 한 접시에',d:'토종순대와 부추고기순대를 함께 담았어요.',p:ml(9000,13000),heat:0,t:{share:2,meat:1},m:'happy hungry',a:'family young senior',s:['jeyuk','ramen']},
{id:'buchu',nocup:1,n:'부추고기순대',e:'부추와 고기로 채운 순대',d:'부추와 고기가 들어 담백해요.',p:ml(9000,12000),heat:0,t:{share:2},m:'happy calm',a:'family young',s:['jeyuk','ramen']},
{id:'tojong',nocup:1,n:'토종순대',e:'속이 꽉 찬 전통 순대',d:'진한 맛의 전통 순대예요.',p:ml(8000,11000),heat:0,t:{share:2},m:'happy cold',a:'senior mid',s:['jeyuk','ramen']},
{id:'pyeon',nocup:1,n:'편육',e:'얇게 썬 차가운 돼지고기',d:'쫀득하게 눌러 얇게 썬 고기예요.',p:ml(8000,11000),heat:0,t:{share:2,meat:1},m:'happy',a:'senior mid',s:['jeyuk','ramen']}],
SD:{setb:['정식세트 부추고기순대','식사에 순대 8조각 추가',5000,'set','정식세트로 부추고기순대 추가'],setp:['정식세트 편육','식사에 편육 10조각 추가',5000,'set','정식세트로 편육 추가'],jeyuk:['큰맘 제육볶음','새로 나온 매콤달콤 볶음',9500],rice:['공깃밥','한 공기 더',1000],ramen:['라면사리','국물과 양념에 넣어서',2000,'','라면사리 추가'],fried:['볶음밥','남은 양념에 볶아서',3000,'','볶음밥 추가'],sundaeadd:['순대 추가','순대를 더 넉넉하게',8000,'','순대 추가'],seonjiadd:['선지 추가','선지를 더 넉넉하게',3000,'','선지 추가'],boneadd:['뼈 추가','뼈를 더 넉넉하게',4500,'','뼈 추가']},
SR:{clear:['setb','setp','jeyuk'],hot:['setb','setp','jeyuk'],hang:['setb','setp','jeyuk'],meat:['setb','setp','rice'],share:['fried','ramen','jeyuk'],new:['setb','setp','jeyuk']},
LUCK:{cold:['따뜻한 국물이 귀한 인연을 부르는 날. 첫 숟갈은 국물부터 드세요.','뚝배기 맨손으로 잡기'],tired:['잘 먹은 한 끼가 기운을 채워 주는 날입니다.','밥 거르고 일하기'],hang:['막혔던 일도 속도 시원하게 풀리는 날입니다.','급하게 먹다 입천장 데기'],hungry:['먹을 복이 활짝 열린 날. 밥 한 공기 추가가 길합니다.','배고플 때 메뉴 오래 고민하기'],happy:['좋은 사람과 나눠 먹으면 복이 두 배가 되는 날입니다.','마지막 한 점을 두고 눈치 보기'],new:['새로운 맛이 행운을 데려오는 날. 안 먹어 본 쪽이 정답입니다.','늘 먹던 것만 고르기'],none:['직접 고른 맛이 최고의 행운입니다. 오늘 선택은 틀림없습니다.','고른 뒤에 또 고민하기']},
STAFF:[
['순대국은 처음인데 뭐가 제일 순해요?','sundae',['sundae','keunmam','naejang'],'뽀얀 순대국이 가장 기본이에요. 내장이 부담스러우시면 순대만, 고기만으로도 됩니다.'],
['얼큰한 순대국 주세요.','keunmam',['keunmam','sundae','suyuk'],'빨간 국물의 큰맘순대국이에요. 5천 원 더하시면 순대나 편육이 나오는 정식세트도 됩니다.'],
['안 맵고 시원한 해장국 있어요?','hwangtae',['hwangtae','ppyeo','naejang'],'황태해장국이 맑고 시원해요. 맵지 않아서 편하게 드실 수 있어요.'],
['새로 나온 순대국이 있다던데요?','tomato',['tomato','siraegi','sundae'],'큰맘 해장 토마토 순대국이에요. 토마토가 들어가 깊고 색다른 맛이에요. 제육볶음도 함께 드려 볼까요?'],
['부모님 몸보신할 만한 게 뭐예요?','samgye',['samgye','kimchi','jeyuk'],'누룽지 녹두 삼계탕 추천드려요. 누룽지와 녹두가 들어가 구수해요.'],
['국물 말고 고기 한 상 있어요?','bossam',['bossam','hwangtae','sonaejang'],'보쌈정식이요. 오겹살보쌈에 순대국 육수, 밥, 반찬까지 한 상에 나와요.'],
['안 매운 순대볶음 있나요?','baek',['baek','garlic','ojing'],'부추 백순대 철판볶음이에요. 담백하게 볶아 양념장에 찍어 드세요. 볶음밥도 추가하실 수 있어요.'],
['오징어랑 순대 같이 먹을 수 있어요?','ojing',['ojing','baek','modumsuyuk'],'순대 오징어 철판볶음이 새로 나왔어요. 매콤달콤해요. 마무리로 볶음밥 어떠세요?'],
['셋이서 국물에 한잔하려고요.','jeongol',['jeongol','bossam','hwangtae'],'순대소곱창전골이 좋아요. 끓여 가며 드시고 라면사리도 추가해 보세요.'],
['뼈에 붙은 고기 발라 먹는 거요.','ppyeo',['ppyeo','galbi','suyuk'],'뼈해장국이에요. 더 넉넉하게 드시려면 뼈 추가도 됩니다.']],
SUBS:[
['정식세트',[['부추고기순대 8조각 또는 편육 10조각','+5,000원']],'순대국·식사류에 더해서 주문해요.'],
['추가사리',[['공깃밥',1000],['라면',2000],['순대',8000],['선지',3000],['뼈추가',4500],['볶음밥',3000]],'메뉴를 주문할 때 추가할 수 있어요.'],
['주류·음료',[['소주','매장 문의'],['막걸리','매장 문의'],['맥주','매장 문의'],['음료수','매장 문의']]]]
};
