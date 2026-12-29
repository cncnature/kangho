// 괴물과 신 예순일곱: 옛이야기 속 싸우는 법이 그대로 공략이 된다. 잡으면 괴이록에 적히고, 적힌 만큼 강해진다.
// 이름과 버릇은 오래된 신화와 민담(공공의 이야기)에서 빌렸다. 모습과 글과 규칙은 새로 지었다. 출처는 CREDITS.md
import { FOES, ZONES } from './data.js';
const TAU = Math.PI * 2, hyp = Math.hypot;
export const FAMS = { yo: ['요괴', '우리 옛이야기와 동아시아의 괴이'], gang: ['강시와 망자', '죽어서도 걷는 것'], jok: ['이계의 종족', '탑 너머에서 온 무리'], su: ['마수', '섞이고 비틀린 짐승'], yong: ['용과 뱀', '비늘 있는 큰 것'], sin: ['신과 거인', '하늘과 땅을 다투던 이름'], yeong: ['영물', '내단을 품은 드문 것'] };
/** 몸: [이름, 갈래, 기운, 등급(b 무리, h 덩치, L 큰 것, Y 영물), 키, 약한 기운, 강한 기운, 버릇, 이야기, 공략] */
const R = (n, fam, e, k, h, weak, hard, q, lore, tip) => ({ n, fam, e, k, h, weak, hard, q, lore, tip });
export const BEASTS = {
  // 요괴
  changgwi: R('창귀', 'yo', 'yin', 'b', 1.8, 'fire', 'venom', 'call', '범에게 죽은 사람의 넋. 범의 심부름을 하며 다음 사람을 꾀어 낸다.', '셋을 베면 부리던 산군이 화가 나 내려온다.'),
  eoduksini: R('어둑시니', 'yo', 'yin', 'L', 2.4, 'fire', 'yin', 'grow', '밤길에 서 있는 어둠. 올려다볼수록 커진다.', '물러서면 커지고, 바싹 붙어 맞서면 줄어든다.'),
  gangcheol: R('강철이', 'yo', 'fire', 'L', 2.8, 'yin', 'fire', 'dry', '용이 되다 만 것. 지나간 자리마다 가뭄이 든다.', '내공을 말린다. 찬 기운으로 식혀라.'),
  bulgasari: R('불가사리', 'yo', 'blade', 'L', 2.6, 'fire', 'blade', 'eat', '쇠를 먹고 자라는 짐승. 칼로는 죽일 수 없다고 했다.', '칼로 베면 먹고 커진다. 불로 녹여라.'),
  dueoksini: R('두억시니', 'yo', 'fist', 'L', 2.2, 'blade', 'fist', 'rage', '잔칫날 사람들의 머리를 누르고 간다는 사나운 귀신.', '반쯤 다치면 날뛴다. 그 전에 몰아쳐라.'),
  yagwanggwi: R('야광귀', 'yo', 'yin', 'b', 1.45, 'fist', null, 'steal', '설날 밤 신발을 훔치러 내려온다.', '엽전을 훔쳐 달아난다. 잡으면 훔친 것의 갑절을 뱉는다.'),
  gumiho_fox: R('구미호', 'yo', 'fire', 'L', 1.7, 'blade', 'fire', 'again', '천 년을 살아 꼬리가 아홉이 된 여우.', '한 번 쓰러져도 꼬리 하나를 버리고 일어난다.'),
  samdu: R('삼두구미', 'yo', 'yin', 'L', 2.2, 'blade', 'venom', null, '머리 셋에 꼬리 아홉. 무덤을 옮기면 찾아온다는 제주의 땅귀신.', '쇠를 싫어한다. 칼로 베어라.'),
  // 강시와 망자
  ironjiang: R('철강시', 'gang', 'fist', 'b', 1.9, 'fire', 'blade', null, '쇳물에 담갔다 꺼낸 강시. 칼날이 미끄러진다.', '칼은 튕겨 나온다. 불로 달구어라.'),
  bloodjiang: R('혈강시', 'gang', 'venom', 'b', 1.95, 'yin', 'venom', 'burst', '피로 빚은 강시. 쓰러질 때 몸속의 독이 터진다.', '쓰러진 자리에서 물러나라.'),
  lich: R('리치', 'gang', 'yin', 'L', 2.1, 'fire', 'yin', 'again', '제 목숨을 그릇에 담아 감춘 마법사.', '한 번은 되살아난다. 불타는 채로 쓰러뜨리면 그대로 끝난다.'),
  deathknight: R('데스나이트', 'gang', 'blade', 'L', 2.15, 'fire', 'yin', 'shell', '섬기던 왕이 죽은 줄 모르는 기사.', '방패를 들면 거의 다치지 않는다. 내릴 때를 노려라.'),
  vampire: R('뱀파이어', 'gang', 'yin', 'L', 1.95, 'fire', 'venom', 'leech', '백 년 묵은 성의 주인. 초대장을 꼭 보낸다.', '때릴 때마다 피가 찬다. 맞지 않는 것이 공격이다.'),
  dullahan: R('듀라한', 'gang', 'blade', 'L', 2.1, 'fist', 'yin', 'gaze', '제 머리를 들고 다니는 아일랜드의 죽음의 전령.', '들고 있는 머리의 눈길을 피해라.'),
  // 이계의 종족
  slime: R('슬라임', 'jok', 'venom', 'b', 1.1, 'yin', 'fist', 'split', '탑의 물때가 뭉쳐 생각을 갖게 된 것.', '쓰러지면 둘로 갈라진다. 얼려서 깨면 갈라지지 않는다.'),
  goblin: R('고블린 전사', 'jok', 'blade', 'b', 1.25, 'fire', null, null, '남의 집 숟가락부터 챙기는 작은 무리.', '혼자는 약하다. 모이기 전에 쓸어라.'),
  goblin_elder: R('고블린 장로', 'jok', 'fire', 'h', 1.4, 'blade', 'fire', 'cheer', '무리에서 글을 읽을 줄 아는 단 하나.', '곁의 무리를 낫게 한다. 먼저 노려라.'),
  kobold: R('코볼트 전사', 'jok', 'fist', 'b', 1.35, 'yin', null, null, '독일 광산의 옛이야기에 사는 심술궂은 광부.', '발이 빠르다. 넓게 베어라.'),
  kobold_elder: R('코볼트 장로', 'jok', 'yin', 'h', 1.6, 'fist', 'yin', 'cheer', '은을 쓸모없는 돌로 바꾸어 놓는다는 늙은이.', '곁의 무리를 낫게 한다. 먼저 노려라.'),
  orc: R('오크 전사', 'jok', 'fist', 'b', 1.95, 'venom', 'fist', null, '싸움을 인사로 아는 무리.', '힘으로 맞서지 말고 독으로 갉아라.'),
  orc_elder: R('오크 장로', 'jok', 'fire', 'h', 2.2, 'venom', 'fist', 'cheer', '흉터의 수로 나이를 센다.', '곁의 무리를 낫게 한다. 먼저 노려라.'),
  lizardman: R('리자드맨', 'jok', 'blade', 'b', 1.85, 'yin', 'venom', null, '늪에서 나라를 세운 비늘 사람들.', '찬 기운에 굳는다.'),
  troll: R('트롤', 'jok', 'fist', 'h', 2.7, 'fire', 'fist', 'regen', '북유럽 산속의 거인. 베인 자리가 바로 아문다.', '불이 붙은 동안에는 낫지 못한다.'),
  mimic: R('미믹', 'jok', 'venom', 'h', 1.5, 'fist', null, 'hide', '보물 상자인 척하는 것. 상자도 처음에는 진짜였다.', '가까이 가야 정체를 드러낸다. 뱃속에 엽전이 많다.'),
  succubus: R('서큐버스', 'jok', 'fire', 'L', 1.85, 'blade', 'fire', 'leech', '남의 꿈에 들어와 기운을 거두어 가는 밤의 손님.', '때릴 때마다 기운을 빼앗는다. 멀리서 싸워라.'),
  // 마수
  golem: R('스톤골렘', 'su', 'fist', 'h', 2.6, 'fist', 'blade', 'shell', '이마의 글자로 움직이는 흙과 돌의 사람.', '칼은 안 든다. 주먹으로 부수어라.'),
  gargoyle: R('가고일', 'su', 'fist', 'b', 1.95, 'fist', 'blade', null, '빗물을 뱉던 지붕의 돌짐승.', '돌이라 칼이 무디다. 두들겨라.'),
  basilisk: R('바실리스크', 'su', 'venom', 'L', 1.5, 'blade', 'venom', 'gaze', '눈길로 죽인다는 뱀의 왕.', '눈이 빛나면 옆이나 뒤로 돌아라.'),
  alraune: R('알라우네', 'su', 'venom', 'L', 2.1, 'fire', 'venom', 'burst', '사람 모양 뿌리에서 핀 꽃. 뽑으면 비명을 지른다.', '쓰러질 때 비명이 터진다. 물러나라.'),
  werewolf: R('웨어울프', 'su', 'blade', 'L', 2.25, 'blade', 'yin', 'rage', '달을 보면 옷이 작아지는 사람.', '반쯤 다치면 날뛴다.'),
  chimera: R('키메라', 'su', 'fire', 'L', 2.4, 'fist', 'fire', null, '사자와 염소와 뱀이 한 몸을 나눠 쓴다.', '불을 뿜는다. 불로는 못 이긴다.'),
  minotaur: R('미노타우로스', 'su', 'fist', 'L', 2.55, 'blade', 'fist', 'rage', '미궁에 갇혀 자란 소머리 사람.', '반쯤 다치면 날뛴다.'),
  harpy: R('하피', 'su', 'blade', 'b', 1.8, 'fire', null, null, '밥상을 채 가는 바람의 새.', '깃이 불에 약하다.'),
  manticore: R('만티코어', 'su', 'venom', 'L', 2.3, 'yin', 'venom', null, '사람 얼굴에 사자 몸, 꼬리에는 독침.', '독은 듣지 않는다.'),
  cerberus: R('케르베로스', 'su', 'fire', 'L', 2.6, 'yin', 'fire', 'rage', '저승 문을 지키는 머리 셋의 개.', '찬 기운으로 셋을 한꺼번에 재워라.'),
  fenrir: R('펜리르', 'su', 'yin', 'L', 2.4, 'fire', 'yin', 'rage', '신들이 가는 끈으로 묶어 둔 북유럽의 이리.', '반쯤 다치면 끈이 끊어진다.'),
  hondon: R('혼돈', 'su', 'yin', 'L', 2.4, null, null, 'holes', '얼굴에 구멍이 없는 사흉. 벗들이 구멍 일곱을 뚫어 주자 죽었다.', '치명타 일곱 번이 구멍 일곱이다.'),
  gunggi: R('궁기', 'su', 'blade', 'L', 2.5, 'fist', 'blade', 'rage', '날개 달린 범. 착한 사람만 골라 문다는 사흉.', '반쯤 다치면 날뛴다.'),
  dool: R('도올', 'su', 'fist', 'L', 2.4, 'venom', 'fist', 'shell', '가르칠 수 없는 고집의 사흉.', '버틸 때는 아무 말도 안 듣는다. 기다렸다 쳐라.'),
  docheol: R('도철', 'su', 'fire', 'L', 2.5, 'yin', null, 'leech', '제 몸까지 먹어 머리만 남았다는 탐식의 사흉.', '맞으면 그만큼 살이 찐다.'),
  humbaba: R('훔바바', 'su', 'venom', 'L', 3, 'blade', 'venom', 'gaze', '길가메시가 만난 삼나무 숲의 파수꾼.', '일곱 빛 눈길을 피하고 도끼처럼 베어라.'),
  // 용과 뱀
  imugi: R('이무기', 'yong', 'yin', 'L', 2.4, 'blade', 'yin', null, '천 년을 기다려 용이 되려는 큰 뱀.', '승천하기 전에 비늘 사이를 베어라.'),
  wyvern: R('와이번', 'yong', 'fire', 'L', 2.8, 'yin', 'fire', null, '다리 둘에 날개 둘. 문장 속에서 날아 나왔다.', '찬 기운에 날개가 언다.'),
  hydra: R('히드라', 'yong', 'venom', 'L', 3.4, 'fire', 'venom', 'heads', '목을 치면 다시 돋는 레르나의 물뱀.', '벤 자리를 불로 지져야 머리가 다시 돋지 않는다.'),
  guyeong: R('구영', 'yong', 'fire', 'L', 3.3, 'yin', 'fire', 'heads', '아홉 머리로 물과 불을 뿜던 것. 예가 활로 쏘았다.', '찬 기운에 약하지만, 벤 머리는 불로 지져야 다시 돋지 않는다.'),
  yamata: R('야마타노오로치', 'yong', 'venom', 'L', 3.8, 'fire', 'venom', 'heads', '여덟 골짜기를 덮는 여덟 머리의 뱀. 술에 약했다.', '벤 자리를 불로 지져야 머리가 다시 돋지 않는다.'),
  medusa: R('메두사', 'yong', 'venom', 'L', 2.2, 'blade', 'venom', 'gaze', '머리카락이 뱀인 고르곤. 마주 보면 돌이 된다.', '눈이 빛나면 정면에 서지 마라.'),
  apophis: R('아포피스', 'yong', 'yin', 'L', 3, 'fire', 'yin', 'gaze', '밤마다 해의 배를 삼키려는 이집트의 뱀.', '해를 닮은 불을 써라.'),
  quetzal: R('케찰코아틀', 'yong', 'blade', 'L', 2.9, 'yin', 'blade', null, '깃털 달린 뱀. 바람과 새벽별의 신.', '바람은 벨 수 없다. 얼려라.'),
  jormungandr: R('요르문간드', 'yong', 'venom', 'L', 4.2, 'fist', 'venom', 'burst', '제 꼬리를 물고 세상을 두른 뱀.', '토르처럼 때려라. 쓰러뜨린 뒤에도 독을 피해 물러나라.'),
  tiamat: R('티아마트', 'yong', 'yin', 'L', 4.4, 'blade', 'yin', null, '짠 바다의 어머니. 몸이 갈라져 하늘과 땅이 되었다.', '열한 괴물을 낳는다. 어미부터 갈라라.'),
  // 신과 거인
  cheongryong: R('청룡', 'sin', 'blade', 'L', 2.9, 'fire', 'blade', null, '동쪽과 봄을 지키는 신.', '나무의 기운이라 불에 약하다.'),
  baekho: R('백호', 'sin', 'blade', 'L', 2.3, 'fire', 'blade', 'rage', '서쪽과 가을을 지키는 신.', '쇠의 기운이라 불에 녹는다.'),
  jujak: R('주작', 'sin', 'fire', 'L', 2.8, 'yin', 'fire', 'again', '남쪽과 여름을 지키는 신.', '재에서 한 번 일어난다. 찬 기운으로 꺼라.'),
  hyeonmu: R('현무', 'sin', 'yin', 'L', 2.4, 'fist', 'yin', 'shell', '북쪽과 겨울을 지키는 거북과 뱀.', '등껍질에 숨으면 기다려라.'),
  anubis: R('아누비스', 'sin', 'yin', 'L', 2.6, 'fire', 'yin', null, '심장을 깃털과 함께 저울에 다는 이.', '두려워하지 않는 마음이 가장 가볍다.'),
  balor: R('발로르', 'sin', 'fire', 'L', 3.2, 'blade', 'fire', 'gaze', '눈 하나로 군대를 쓰러뜨린 켈트의 거인 왕.', '눈꺼풀이 열리면 피해라.'),
  hyeongcheon: R('형천', 'sin', 'blade', 'L', 2.6, 'yin', null, 'again', '목이 잘리자 가슴을 눈으로, 배꼽을 입으로 삼아 싸운 거인.', '한 번 쓰러져도 도끼를 놓지 않는다.'),
  chiwoo: R('치우', 'sin', 'blade', 'L', 2.7, 'yin', 'blade', 'rage', '구리 머리에 쇠 이마를 가졌다는 싸움의 신. 처음으로 병기를 만들었다.', '쇠로는 안 된다. 서리로 식혀라.'),
  daebyeol: R('대별왕', 'sin', 'yin', 'L', 2.05, 'blade', 'yin', null, '활로 해 하나를 떨어뜨리고 저승을 맡은 제주의 형.', '활을 당길 때 옆으로 비켜라.'),
  sobyeol: R('소별왕', 'sin', 'fire', 'L', 2.05, 'fist', null, 'swap', '형의 꽃을 제 앞에 옮겨 놓고 이승을 얻은 제주의 아우.', '서 있는 자리를 슬쩍 바꿔치기한다. 바뀐 뒤를 조심해라.'),
  surtr: R('수르트', 'sin', 'fire', 'L', 3.6, 'yin', 'fire', 'warm', '세상의 끝에 불 칼을 들고 오는 북유럽의 거인.', '불을 쓰면 오히려 낫는다.'),
  typhon: R('티폰', 'sin', 'fire', 'L', 3.4, 'blade', 'fire', 'rage', '제우스의 힘줄을 끊은 적 있는 폭풍의 거인.', '번개처럼 베어라.'),
  // 영물
  hwari: R('만년화리', 'yeong', 'fire', 'Y', 2.3, 'yin', 'fire', null, '만 년을 산 붉은 잉어. 내단이 불처럼 뜨겁다.', '내단은 체력이 된다.'),
  baekwon: R('설산 백원', 'yeong', 'fist', 'Y', 2.3, 'fire', 'yin', null, '눈 덮인 산에서 권법을 익힌 흰 원숭이.', '내단은 공격력이 된다.'),
  inmyeon: R('인면지주', 'yeong', 'venom', 'Y', 1.9, 'fire', 'venom', 'leech', '등에 사람 얼굴이 떠오른 큰 거미.', '내단은 치명타 피해가 된다.'),
  dokgak: R('독각교룡', 'yeong', 'blade', 'Y', 2.7, 'fist', 'blade', null, '뿔 하나가 먼저 돋은 어린 용.', '내단은 내공이 된다.') };
const B = BEASTS; for (const m in B) B[m].m = m;
export const DAN = { hwari: ['만년화리의 내단', '최대 체력', { hp: 0.03 }], baekwon: ['백원의 내단', '공격력', { atk: 0.02 }], inmyeon: ['인면지주의 내단', '치명타 피해', { critd: 0.04 }], dokgak: ['교룡의 내단', '최대 내공', { mp: 0.05 }] }, DANMAX = 5;

// ── 적으로 세우기. bt_ 무리, bz_ 강호의 큰 괴이와 영물, bo_ 탑의 괴수
const SP = { slime: 3.6, golem: 3.4, troll: 3.8, harpy: 6, kobold: 5.6, goblin: 5.2, yagwanggwi: 6, bloodjiang: 4.2, ironjiang: 3.8, mimic: 4.6 };
const small = (id, m, n, tint, big = 0) => { const b = B[m], h = big || !'b'.includes(b.k), T = big ? 2.7 : Math.max(1.35, b.h), s = +(big || T > b.h ? T / b.h : 1).toFixed(2); FOES[id] = { n: n ?? b.n, m, beast: m, e: b.e, q: b.q, weak: b.weak, hard: b.hard, clip: 'attack', hp: h ? 2.6 : 1.1, atk: h ? 1.5 : 1.05, sp: SP[m] ?? (h ? 4 : 4.8), r: +((h ? 2.5 : 1.8) / s).toFixed(2), s, tint }; return id; };
for (const m in B) { const b = B[m]; if ('bh'.includes(b.k)) small('bt_' + m, m, null, undefined, b.k === 'h' && b.h < 2 ? 1 : 0); }
const large = (id, m, n, o) => { const b = B[m], T = o.T ?? 3.4, s = +(T / b.h).toFixed(2); FOES[id] = { n: n ?? b.n, m, beast: m, e: b.e, q: b.q, weak: b.weak, hard: b.hard, clip: 'attack', atk: 2, sp: 5, r: +(2.7 / s).toFixed(2), rad: +(T * 0.24).toFixed(2), s, ...o }; return id; };
/** 사냥터마다 이따금 나타나는 큰 괴이와, 아주 드문 영물 */
export const ODD = { camp: ['eoduksini', 'dueoksini'], bamboo: ['eoduksini', 'dueoksini'], grave: ['samdu', 'eoduksini'], forest: ['gumiho_fox', 'dueoksini'], desert: ['gangcheol', 'bulgasari'], coast: ['imugi', 'samdu'], tomb: ['samdu', 'bulgasari'], marsh: ['imugi', 'eoduksini'], rift: ['bulgasari', 'gangcheol'], war: ['bulgasari', 'dueoksini'], peak: ['gangcheol', 'gumiho_fox'] };
export const RARE = { camp: 'inmyeon', bamboo: 'baekwon', grave: 'inmyeon', forest: 'inmyeon', desert: 'dokgak', coast: 'hwari', tomb: 'inmyeon', marsh: 'hwari', rift: 'dokgak', war: 'dokgak', peak: 'baekwon' };
for (const m of new Set([...Object.values(ODD).flat(), ...Object.values(RARE)])) large('bz_' + m, m, null, { big: 1, hp: m in DAN ? 15 : 10 });
large('bz_sangun', 'baekho', '산군', { big: 1, hp: 11, e: 'fist', tint: [1.35, 0.85, 0.5], sp: 6 }); FOES.bz_sangun.beast = null;
/** 강호 사냥터에 섞여 드는 무리. 맨 끝의 드문 것 바로 앞에 선다 */
const ADD = { camp: ['yagwanggwi'], grave: ['yagwanggwi', 'ironjiang'], forest: ['changgwi'], bamboo: ['changgwi', 'yagwanggwi'], tomb: ['ironjiang'], marsh: ['bloodjiang'], war: ['ironjiang'], peak: ['bloodjiang'] };
for (const z in ADD) { const l = ZONES[z].foes; if (l.length < 3) l.push(...ADD[z].map((m) => 'bt_' + m)); else l.splice(-1, 0, ...ADD[z].map((m) => 'bt_' + m)); }

// ── 탑의 괴수 층: 끝자리가 7인 층마다 무리 셋과 큰 것 하나
const N7 = [
  // 1~100: 이계의 종족
  ['goblin_elder', '숟가락 도둑의 장로'], ['mimic', '보물 창고였던 상자'], ['kobold_elder', '은을 숨긴 장로'], ['golem', '공장이 빚은 돌사람'], ['orc_elder', '흉터가 백 개인 장로'], ['troll', '얼음 다리의 트롤'], ['basilisk', '읽는 이를 읽는 뱀'], ['gargoyle', '심장부의 돌지붕'], ['ironjiang', '이름 지워진 철강시'], ['gumiho_fox', '심연을 건너온 구미호'],
  // 101~200: 별들 사이의 사신
  ['wyvern', '유성을 타는 와이번'], ['cheongryong', '동쪽 별의 청룡'], ['manticore', '포자를 먹은 만티코어'], ['baekho', '서쪽 별의 백호'], ['chimera', '세 별이 섞인 키메라'], ['jujak', '남쪽 별의 주작'], ['harpy', '혜성의 하피 여왕'], ['hyeonmu', '북쪽 별의 현무'], ['golem', '운석으로 된 골렘'], ['gangcheol', '별을 말리는 강철이'],
  // 201~500: 마계
  ['werewolf', '달을 미룬 웨어울프'], ['alraune', '빈 궁전의 알라우네'], ['lich', '뒷말을 모으는 리치'], ['minotaur', '장부를 지키는 미노타우로스'], ['succubus', '꿈의 줄을 세우는 서큐버스'], ['dullahan', '핑계를 듣지 않는 듀라한'], ['harpy', '남의 잔치의 하피 여왕'], ['deathknight', '식지 않는 가마의 데스나이트'], ['docheol', '바닥없는 도철'], ['vampire', '해를 모르는 뱀파이어'],
  ['medusa', '맹세를 굳힌 메두사'], ['cerberus', '돌아볼 수 없는 문의 케르베로스'], ['dool', '훈수를 거절한 도올'], ['mimic', '잠긴 곳간의 왕'], ['hondon', '네 계절의 혼돈'], ['chimera', '답장을 태운 키메라'], ['gunggi', '손가락질하는 궁기'], ['lich', '세 시의 리치'], ['basilisk', '거울을 깬 바실리스크'], ['troll', '동상을 들고 선 트롤'],
  ['werewolf', '그만두지 않은 웨어울프'], ['succubus', '붉은 달의 서큐버스'], ['alraune', '우물가의 알라우네'], ['manticore', '웃는 만티코어'], ['eoduksini', '불 꺼진 복도의 어둑시니'], ['vampire', '빈 식탁의 뱀파이어'], ['deathknight', '결투장의 데스나이트'], ['docheol', '나라를 삼킨 도철'], ['hondon', '별 없는 고개의 혼돈'], ['gunggi', '돌아가지 못한 궁기'],
  // 501~900: 신화의 괴수
  ['hydra', '레르나의 히드라'], ['anubis', '저울을 든 아누비스'], ['hyeongcheon', '춤추는 형천'], ['apophis', '해를 쫓는 아포피스'], ['yamata', '여덟 골짜기의 오로치'], ['humbaba', '삼나무 숲의 훔바바'], ['balor', '독눈의 발로르'], ['quetzal', '새벽별의 케찰코아틀'], ['guyeong', '흉수의 구영'], ['fenrir', '끈에 묶인 펜리르'],
  ['medusa', '고르곤의 막내 메두사'], ['minotaur', '크레타의 미노타우로스'], ['cerberus', '저승의 개 케르베로스'], ['cheongryong', '하늘못의 청룡'], ['baekho', '흰 서리의 백호'], ['jujak', '재에서 난 주작'], ['hyeonmu', '검은 바다의 현무'], ['wyvern', '문장을 찢은 와이번'], ['dullahan', '검은 말을 잃은 듀라한'], ['bulgasari', '신의 병기를 먹은 불가사리'],
  ['hydra', '백 번 돋은 히드라'], ['imugi', '승천을 앞둔 이무기'], ['anubis', '깃털을 쥔 아누비스'], ['samdu', '신의 무덤을 옮긴 삼두구미'], ['hyeongcheon', '하늘에 맞선 형천'], ['dueoksini', '신의 잔치의 두억시니'], ['apophis', '낮을 삼킨 아포피스'], ['quetzal', '돌아온 케찰코아틀'], ['yamata', '술 깬 오로치'], ['balor', '눈꺼풀을 연 발로르'],
  ['guyeong', '물불의 구영'], ['humbaba', '일곱 빛의 훔바바'], ['hondon', '이름 전의 혼돈'], ['gunggi', '바람 탄 궁기'], ['dool', '꺾이지 않는 도올'], ['docheol', '제 몸을 먹은 도철'], ['golem', '청동 거인'], ['gangcheol', '불비의 강철이'], ['gumiho_fox', '만 년 묵은 구미호'], ['fenrir', '끈을 물어뜯는 펜리르'],
  // 901~990: 이름난 신들의 적
  ['chiwoo', '구리 머리 치우'], ['daebyeol', '저승의 대별왕'], ['sobyeol', '이승의 소별왕'], ['surtr', '불 칼의 수르트'], ['jormungandr', '세상을 두른 요르문간드'], ['typhon', '폭풍의 티폰'], ['fenrir', '끈을 끊은 펜리르'], ['apophis', '마지막 밤의 아포피스'], ['tiamat', '짠 바다의 티아마트']];
const MV = [['fan', 'leap', 'graves'], ['orbs', 'beam', 'graves'], ['leap', 'fan', 'beam'], ['graves', 'orbs', 'leap']], MVM = { daebyeol: ['beam', 'orbs', 'leap'], tiamat: ['call', 'beam', 'orbs', 'graves'], chiwoo: ['fan', 'leap', 'graves', 'beam'], medusa: ['orbs', 'graves', 'call'], goblin_elder: ['call', 'orbs', 'graves'], kobold_elder: ['call', 'orbs', 'graves'], orc_elder: ['call', 'leap', 'fan'] };
const HUE = [null, [1.25, 0.8, 0.8], [0.8, 0.95, 1.3], [1.25, 1.15, 0.8]], seen = {};
N7.forEach(([m, n], b) => { const k = seen[m] = (seen[m] ?? -1) + 1; large('bo_' + (b * 10 + 7), m, n, { boss: 1, T: b >= 90 ? 4.8 : b >= 50 ? 4.2 : 3.6, atk: 2.4, sp: 5.4, hp: Math.round(100 + Math.min(100, b * 1.2)), moves: MVM[m] ?? MV[b % 4], ...(HUE[k] ? { tint: HUE[k] } : {}) }); });
const PRE = [[['slime', 'goblin', 'goblin_elder'], ['slime', 'yagwanggwi', 'mimic'], ['kobold', 'slime', 'kobold_elder'], ['kobold', 'gargoyle', 'golem'], ['orc', 'goblin', 'orc_elder'], ['orc', 'kobold', 'troll'], ['lizardman', 'gargoyle', 'mimic'], ['gargoyle', 'orc', 'golem'], ['ironjiang', 'bloodjiang', 'troll'], ['changgwi', 'lizardman', 'orc_elder']].map((l) => l.map((m) => 'bt_' + m))];
const KIN = { st: ['별가루', [0.75, 1.0, 1.45]], hl: ['마계의', [1.35, 0.65, 0.65]], gd: ['신역의', [1.3, 1.18, 0.85]] }, mob = (k, m) => { const id = `bt_${k}_${m}`; return FOES[id] ? id : small(id, m, `${KIN[k][0]} ${B[m].n}`, KIN[k][1], B[m].k === 'h' && B[m].h < 2 ? 1 : 0); };
const TRI = [['slime', 'harpy', 'golem'], ['gargoyle', 'lizardman', 'troll'], ['goblin', 'harpy', 'goblin_elder'], ['orc', 'gargoyle', 'orc_elder'], ['kobold', 'lizardman', 'kobold_elder'], ['ironjiang', 'bloodjiang', 'mimic'], ['changgwi', 'yagwanggwi', 'golem']];
/** 그 층계의 괴수 층에 나오는 무리 */
export const mobsOf = (b) => (b < 10 ? PRE[0][b] : TRI[b % TRI.length].map((m) => mob(b < 20 ? 'st' : b < 50 ? 'hl' : 'gd', m)));
for (let b = 10; b < 99; b++) mobsOf(b);
/** 괴수 층인가. 맨 위 아홉 층은 신의 자리라 빠진다 */
export const beastFloor = (n) => n % 10 === 7 && n < 990;
export const beastOf = (n) => 'bo_' + (Math.floor(n / 10) * 10 + 7);

// ── 괴이록: 벤 수만큼 세 단계로 적힌다
export const beastFresh = () => ({ book: {}, weak: {}, dan: {} });
export const STEPS = { b: [10, 60, 300], h: [5, 30, 150], L: [1, 4, 12], Y: [1, 3, 8] };
export const tierBy = (m, n) => STEPS[B[m].k].filter((x) => (n || 0) >= x).length;
export const tierFor = (T, m) => tierBy(m, T.book?.[m]);
export const nextStep = (T, m) => STEPS[B[m].k].find((x) => x > (T.book?.[m] || 0)) ?? null;
export const pages = (T, fam) => Object.keys(B).reduce((n, m) => n + (!fam || B[m].fam === fam ? tierFor(T, m) : 0), 0);
export const PAGE = 0.001, KINP = 0.01;
export function beastBuff(T) { const n = pages(T), o = n ? { atk: n * PAGE, hp: n * PAGE } : {}; for (const m in T.dan || {}) for (const k in DAN[m]?.[2]) o[k] = (o[k] || 0) + DAN[m][2][k] * Math.min(DANMAX, T.dan[m]); return o; }

// ── 싸움의 버릇 (World 에 섞는다)
const HEAD = [0.75, 0.5, 0.25];
export const Lore = {
  /** 때리는 순간: 약한 기운과 강한 기운, 그리고 버릇. 피해에 곱할 값을 돌려준다 */
  lore(f, e, crit) {
    const d = f.d, T = this.g.tower, el = e || this.g.hero.elem; let m = 1; if (d.beast) m += KINP * this.famOf(B[d.beast].fam);
    if (el && d.weak === el) { m *= 1.5; if (!T.weak[d.beast] && d.beast) { T.weak[d.beast] = 1; this.emit('beast', { t: 'weak', m: d.beast, e: el }); } } else if (el && d.hard === el) m *= 0.55;
    if (el === 'fire') f.cut = 2; if (d.q === 'eat' && el === 'blade' && (f.fed || 0) < 40) { f.fed = (f.fed || 0) + 1; f.s = f.s0 * (1 + f.fed * 0.012); f.atk = f.a0 * (1 + f.fed * 0.012); }
    else if (d.q === 'warm' && el === 'fire') { f.hp = Math.min(f.max, f.hp + f.max * 0.002); m *= 0.3; }
    else if (d.q === 'holes' && crit && !(f.hole > this.t)) { f.hole = this.t + 0.6; f.holes = (f.holes || 0) + 1; this.emit('beast', { t: 'hole', n: f.holes, x: f.x, z: f.z }); if (f.holes === 7) f.hp -= f.max * 0.3; }
    if (f.shut > 0) m *= 0.2; if (d.q === 'hide' && !f.aggro) this.emit('beast', { t: 'hide', x: f.x, z: f.z }); return m; },
  famOf(k) { const c = this.fam ??= {}; return c[k] ??= pages(this.g.tower, k); },
  /** 적이 나를 맞힌 순간 */
  bite(f) { const q = f.d.q, h = this.g.hero; if (q === 'leech') f.hp = Math.min(f.max, f.hp + f.max * (f.boss || f.d.big ? 0.02 : 0.15)); else if (q === 'dry') h.mp = Math.max(0, h.mp - h.maxMp * 0.12); else if (q === 'steal' && !f.loot && h.gold > 0) { f.loot = Math.min(h.gold, 20 + this.lv * 12); h.gold -= f.loot; f.run = 9; this.emit('beast', { t: 'steal', n: f.loot }); } },
  /** 살아 있는 동안 */
  habit(f, dt, d) {
    const q = f.d.q, P = this.P; f.s0 ??= f.s; f.a0 ??= f.atk; if (f.cut > 0) f.cut -= dt;
    if (q === 'grow') { const far = d > 7, to = far ? 1.7 : d < 4.5 ? 0.7 : 1; f.g = (f.g ?? 1) + Math.sign(to - (f.g ?? 1)) * Math.min(Math.abs(to - (f.g ?? 1)), dt * (far ? 0.12 : 0.2)); f.s = f.s0 * f.g; f.atk = f.a0 * f.g; }
    else if (q === 'regen') { if (!(f.burn > 0)) f.hp = Math.min(f.max, f.hp + f.max * 0.012 * dt); }
    else if (q === 'rage') { if (!f.mad && f.hp < f.max * 0.5) { f.mad = 1; f.atk *= 1.25; f.s *= 1.08; f.cd = 0; if (f.boss || f.d.big) this.emit('beast', { t: 'rage', type: f.type, x: f.x, z: f.z }); } }
    else if (q === 'shell') { f.sh = (f.sh ?? 6) - dt; if (f.shut > 0) f.shut -= dt; else if (f.sh <= 0 && d < 14) { f.shut = f.boss || f.d.big ? 2.2 : 1.4; f.sh = 9; this.emit('beast', { t: 'shut', x: f.x, z: f.z, r: 1.6 * f.s, s: f.shut }); } }
    else if (q === 'cheer') { f.ch = (f.ch ?? 3) - dt; if (f.ch <= 0) { f.ch = 5; for (const o of this.foes) if (o !== f && o.st !== 'dead' && !o.boss && hyp(o.x - f.x, o.z - f.z) < 7) o.hp = Math.min(o.max, o.hp + o.max * 0.25); this.emit('beast', { t: 'cheer', x: f.x, z: f.z, r: 7 }); } }
    else if (q === 'gaze' && f.st === 'chase') { f.gz = (f.gz ?? 4) - dt; if (f.gz <= 0 && d < 11) { f.gz = 7; const yaw = Math.atan2(P.x - f.x, P.z - f.z); this.foeArea(f, { shape: 'cone', x: f.x, z: f.z, yaw, r: 11, arc: 0.9, delay: 1.1, mul: f.boss || f.d.big ? 1.1 : 0.7 }); this.emit('beast', { t: 'gaze', x: f.x, z: f.z, type: f.type }); } }
    else if (q === 'swap') { f.sw = (f.sw ?? 6) - dt; if (f.sw <= 0 && d > 2 && d < 16 && !this.maze && !P.dead && f.st === 'chase') { f.sw = 10; [P.x, f.x] = [f.x, P.x]; [P.z, f.z] = [f.z, P.z]; this.emit('beast', { t: 'swap', x: P.x, z: P.z, x2: f.x, z2: f.z }); } }
    else if (q === 'heads') { const i = f.head || 0; if (i < 3 && f.hp < f.max * HEAD[i]) { f.head = i + 1; if (f.burn > 0 || f.cut > 0) { f.sear = (f.sear || 0) + 1; f.hp -= f.max * 0.04; this.emit('beast', { t: 'sear', x: f.x, z: f.z }); if (f.hp <= 0) { this.kill(f, P.x, P.z, 4); return true; } } else { f.hp = Math.min(f.max, f.hp + f.max * 0.14); this.emit('beast', { t: 'head', x: f.x, z: f.z }); } } }
    if (f.run > 0 && f.st !== 'dead') { f.run -= dt; const a = Math.atan2(f.x - P.x, f.z - P.z); f.yaw = a; f.x += Math.sin(a) * 6.4 * dt; f.z += Math.cos(a) * 6.4 * dt; f.sp = 6.4; f.st = 'chase'; f.cd = 2; if (f.run <= 0) { f.loot = 0; f.gone = 1; f.hp = 0; this.kill(f, P.x, P.z, 1); this.emit('beast', { t: 'fled' }); } return true; } },
  /** 쓰러지는 순간. 참이면 아직 쓰러지지 않는다 */
  last(f) {
    const q = f.d.q; if (q === 'again' && !f.once && !(f.d.beast === 'lich' && f.burn > 0)) { f.once = 1; f.hp = f.max * 0.3; f.born = 1.1; f.burn = f.poison = 0; f.st = 'chase'; f.t = 0; this.emit('beast', { t: 'again', type: f.type, x: f.x, z: f.z }); return true; } return false; },
  /** 쓰러진 뒤: 갈라지고, 터지고, 뱉고, 부르고, 괴이록에 적힌다 */
  tally(f) {
    const d = f.d, q = d.q, g = this.g, T = g.tower, r = g.rng, m = d.beast;
    if (q === 'split' && !f.half && !(f.frozen > 0) && f.y < 9 && this.foes.length < this.max) for (let i = 0; i < 2; i++) { const o = this.spawn(f.type, f.x + (i ? 0.7 : -0.7), f.z, { aggro: true, hpk: 0.35 }); o.half = 1; o.s *= 0.65; o.xp *= 0.3; o.atk *= 0.6; if (this.fl) o.extra = 1; }
    if (q === 'burst') { const R = f.boss || d.big ? 6 : 2.6; this.foeArea(f, { x: f.x, z: f.z, r: R, delay: 1.0, mul: f.boss ? 1 : 0.7 }); this.emit('fx', { fx: 'cloud', x: f.x, z: f.z, r: R * 0.8, e: 'venom', life: 0.8, delay: 1.0, foe: 1 }); }
    if (f.loot) this.toss(f, 'gold', { n: f.loot * 2 }); if (q === 'hide') this.toss(f, 'gold', { n: 60 + this.lv * 20 });
    if (q === 'call' && !this.fl && ++this.ghosts % 3 === 0 && !this.oddOn()) this.sense('bz_sangun');
    if (!m || f.gone || f.half || this.fl?.trial === 'pro') return; const a = tierBy(m, T.book[m]); T.book[m] = (T.book[m] || 0) + 1; const b = tierBy(m, T.book[m]); if (b > a || T.book[m] === 1) { this.fam = null; g.fit(); this.emit('beast', { t: 'page', m, n: b, first: T.book[m] === 1 }); }
    if (DAN[m] && d.big && (T.dan[m] || 0) < DANMAX) { T.dan[m] = (T.dan[m] || 0) + 1; g.fit(); this.emit('beast', { t: 'dan', m, n: T.dan[m] }); } },
  // ── 강호의 괴이
  oddOn() { return this.foes.some((f) => f.oddly && f.st !== 'dead'); },
  odd(type) { const P = this.P, r = this.g.rng, R = this.z.R - 4; for (let k = 0; k < 12; k++) { const a = r() * TAU, d = 14 + r() * 5, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d; if (hyp(x, z) > R && k < 11) continue; const f = this.spawn(type, x, z, { aggro: true }); this.bound(f); f.oddly = 1; f.born = 1.2; f.cd = 2; this.emit('beast', { t: 'odd', type, x, z, rare: FOES[type].beast in DAN }); return f; } },
  stepOdd(dt) { if (this.g.hero.lv < 5 || !ODD[this.id] || this.boss || this.ward || this.P.dead) return; if (this.oddOn()) return; this.oddT -= dt; const r = this.g.rng; if (!this.omen && this.oddT < 5) this.sense('bz_' + (r() < 0.16 ? RARE[this.id] : ODD[this.id][r() < 0.5 ? 0 : 1])); if (this.oddT > 0) return; this.oddT = 80 + r() * 50; const t = this.omen; this.omen = null; this.odd(t); },
  /** 나타나기 다섯 숨 전의 낌새. 화면은 이때 모습을 받아 둔다 */
  sense(type) { this.omen = type; this.oddT = 5; this.emit('beast', { t: 'omen', type, rare: FOES[type].beast in DAN }); },
  // ── 탑의 괴수
  stepBeast() { const f = this.fl; if (f.came || f.got < f.need * 0.45) return; f.came = 1; const P = this.P, a = this.g.rng() * TAU, b = this.spawn(f.beast, P.x + Math.sin(a) * 10, P.z + Math.cos(a) * 10, { aggro: true }); this.bound(b); b.prowl = 1; b.born = 1; b.cd = 2; this.boss = b; this.emit('boss', { type: b.type, id: b.id, say: null, tower: f.n, beast: 1 }); },
  beastDown(f) { this.boss = null; this.slow = 1; this.emit('bossdown', { type: f.type, x: f.x, z: f.z }); this.g.tower.ms += 4 + (this.fl.band >> 2); this.toss(f, 'stone', { n: 2 }); this.fl.beast = null; } };
