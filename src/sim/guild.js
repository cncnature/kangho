// 내 길드: 용병과 영웅을 스무 명까지 모아 악당 길드, 다른 차원의 침공군과 싸운다. 강호의 특산품을 서울에 팔아 돈을 댄다.
// 저장하는 것은 모두 g.tower.own 과 g.tower.won, g.tower.cargo 안에 있다. tower.js 를 불러오지 않는다.
import { FOES, SKILLS } from './data.js'; import { SECTS } from './sects.js'; import { randGem, addGem } from './forge.js'; import { makeItem } from './hero.js'; import { floorLv } from './heaven.js';
export const MAX = 20, LVMAX = 20, STARMAX = 5;
/** 돈의 단위는 만 원 */
export const money = (n) => (n >= 1e4 ? `${Math.floor(n / 1e4).toLocaleString()}억${n % 1e4 >= 1 ? ' ' + Math.floor(n % 1e4).toLocaleString() + '만' : ''} 원` : `${Math.floor(n).toLocaleString()}만 원`);
export const guildFresh = () => ({ own: null, won: 0, cargo: {}, sold: null });
export const GRADE = [['C', 0.08, '#9ab0c0'], ['B', 0.12, '#7ad0a0'], ['A', 0.17, '#6ab8ff'], ['S', 0.24, '#d08aff'], ['SS', 0.32, '#ffc850']];
export const ROLE = { tank: ['방패', '받는 피해를 줄인다'], blade: ['검', '가까이서 벤다'], shot: ['사격', '멀리서 쏜다'], mage: ['술법', '넓게 터뜨린다'], heal: ['치유', '모두의 체력을 되돌린다'] };
const SK = { tank: ['heavy2', 'seven2'], blade: ['plum2', 'blood2'], shot: ['cloud2', 'sun2'], mage: ['song2', 'cloud2'], heal: ['song2', 'seven2'] };
/** 영입할 수 있는 영웅 서른아홉: 이름, 별명, 등급, 맡은 일, 몸, 얼굴, 빛깔, 한마디 */
const L = [
  ['허도경', '편의점 야간조', 0, 'blade', 'm1', 'm_nokrim', 0x7ac85a, '교대 시간만 지켜 주시면 됩니다.'], ['문소리', '전직 배달왕', 0, 'shot', 'w1', 's_gollyun', 0x6ac8ff, '5분 안에 도착합니다. 어디든요.'], ['백길상', '공사장 반장', 0, 'tank', 'm2', 'm_gongdong', 0xe8a040, '안전모부터 써라.'], ['유단비', '동네 약사', 0, 'heal', 'w1', 's_ami', 0x8affc0, '식후 30분에 드세요. 싸움은 식전에 하시고요.'],
  ['오만석', '택시 기사', 0, 'blade', 'm1', 'm_jongnam', 0xffe04a, '강변북로는 제가 압니다.'], ['진가람', '수영 강사', 0, 'mage', 'w2', 's_haenam', 0x5ab0ff, '숨부터 쉬세요. 거기서부터예요.'], ['서무영', '도서관 사서', 0, 'mage', 'm1', 'm_hyeongsan', 0xb0a0ff, '조용히 싸웁시다.'], ['나금자', '시장 반찬 가게', 0, 'tank', 'w2', 's_sorim', 0xff9a5a, '젊은 사람이 밥은 먹었어?'],
  ['강이준', '전직 유도 선수', 1, 'tank', 'm2', 'm_sorim', 0xd8a060, '잡으면 안 놓습니다.'], ['표지수', '빙벽 등반가', 1, 'blade', 'w2', 's_jeonjin', 0x9ae8ff, '떨어지는 건 연습 많이 했어요.'], ['남궁현', '폐업한 도장 관장', 1, 'blade', 'm2', 'm_jeomchang', 0xffffff, '관원은 없지만 검은 있다.'], ['한새롬', '드론 촬영 기사', 1, 'shot', 'w1', 's_nokrim', 0x7affa0, '각도 좋네요. 쏠게요.'], ['도하율', '응급 구조사', 1, 'heal', 'm1', 'm_ami', 0xff8a8a, '제 앞에서는 못 죽습니다.'],
  ['양세린', '플라멩코 무용수', 1, 'blade', 'w3', 's_hwasan', 0xff5a7a, '박자에 맞춰 넘어뜨릴게요.'], ['구본철', '은퇴한 소방관', 1, 'tank', 'm3', 'm_cheongseong', 0xff6a3a, '불 속보다 덥지는 않네.'], ['차예진', '양궁 지도자', 1, 'shot', 'w2', 's_jongnam', 0xe8d070, '바람은 왼쪽에서 셋.'], ['모해일', '심야 라디오 진행자', 1, 'mage', 'm2', 'm_haenam', 0x8a8aff, '오늘 첫 곡은 천둥입니다.'], ['공소희', '향수 조향사', 1, 'mage', 'w3', 's_dangga', 0xb07aff, '이 향은 삼 초 뒤에 폭발해요.'],
  ['권태산', '무패의 철벽', 2, 'tank', 'm3', 'm_hyeolgyo', 0xe05a4a, '뒤는 보지 마라. 내가 있다.'], ['임소야', '달빛 저격수', 2, 'shot', 'w3', 'mukryeon', 0xa0b0ff, '숨 한 번에 한 발.'], ['주아린', '설원의 창', 2, 'blade', 'w3', 'seolha', 0xc0f0ff, '춥다고요? 이제 시작인데.'], ['최강록', '붉은 도끼', 2, 'blade', 'm3', 'warlord', 0xff4a3a, '도끼는 말이 없다. 나도 없다.'], ['단예나', '꽃집 주인', 2, 'heal', 'w2', 's_cheongseong', 0xffa0d0, '시든 것도 물 주면 살아요.'], ['현무진', '바둑 명인', 2, 'mage', 'm3', 'm_mudang', 0x6ae0c0, '스물세 수 뒤에 이깁니다.'], ['백운하', '구름 낚시꾼', 2, 'shot', 'm2', 'm_gollyun', 0xe0f0ff, '물었다.'], ['이채령', '무대 마술사', 2, 'mage', 'w3', 'yeonhwa', 0xff8a4a, '소매 안에는 아무것도 없습니다. 불 말고는.'], ['류사화', '뱀 사육사', 2, 'blade', 'w2', 'yahui', 0x9aff7a, '물지 않아요. 저는요.'],
  ['제갈윤', '전술 자문', 3, 'mage', 'm3', 'm_jeonjin', 0x5ad0ff, '이긴 싸움만 나가면 집니다. 배울 게 없거든요.'], ['천세라', '유성의 활', 3, 'shot', 'w3', 'jinryeong', 0xffd87a, '별은 원래 떨어지는 거예요.'], ['독고준', '이름 없는 검', 3, 'blade', 'm3', 'm_hwasan', 0xff7ab0, '이름은 이긴 뒤에 말하지.'], ['비비안 노', '오페라의 유령손', 3, 'mage', 'w3', 'heukgyo', 0x9a6aff, '마지막 음은 당신이 쓰러지는 소리.'], ['하태웅', '산 하나', 3, 'tank', 'm3', 'm_magyo', 0xb0a080, '밀어 봐라.'], ['성가온', '기적의 손', 3, 'heal', 'w3', 'healer', 0xa0ffd8, '기적은 근무 시간에만 일어나요.'], ['미레유 강', '장미 결투사', 3, 'blade', 'w3', 'jeokryeon', 0xff3a5a, '예의 바르게 이겨 드리죠.'],
  ['운령', '구름 위의 은둔자', 4, 'mage', 'w3', 'gumiho', 0xffb0f0, '천 년 만에 내려왔더니 커피가 생겼더구나.'], ['무휼', '왕관을 버린 창', 4, 'blade', 'm3', 'mhero2', 0xffd050, '왕은 줄을 서지 않는다더군. 그래서 그만뒀다.'], ['세이렌 윤', '바다를 부르는 목소리', 4, 'heal', 'w3', 'jeokwol', 0x5affe0, '들리면 이미 늦었어요.'],
  ['홍이연', '협회를 나온 조사관', 4, 'shot', 'suit', 'inn', 0xff7a50, '서류는 그만 쓸래요. 이제 직접 갈 거예요.', 'guide'], ['단아람', '망치를 든 장인', 4, 'tank', 'work', 'smith', 0xffb040, '내가 만든 갑옷은 내가 제일 잘 입어요.', 'maker'], ['서하은', '현장으로 나온 연구원', 4, 'mage', 'lab', 'healer', 0x8ae0ff, '가설은 맞아 봐야 알죠. 아, 때려 봐야요.', 'lab']];
/** 새로 그린 초상을 쓰는 사람들 */
const PIC = { 차예진: 'rec1', 권태산: 'rec2', 성가온: 'rec3', 무휼: 'rec4', '비비안 노': 'rec5', 남궁현: 'rec6' };
export const ROSTER = {}; L.forEach(([n, t, q, role, b, h, c, say, folk], i) => { ROSTER['gm_' + i] = { id: 'gm_' + i, n, t, q, role, m: `hx_${b}+${h}#${c.toString(16)}`, p: folk ? 'f_' + folk : PIC[n] ?? h, c, say, folk: folk || null }; });
export const HEROINE = Object.fromEntries(Object.values(ROSTER).filter((r) => r.folk).map((r) => [r.folk, r.id]));
const POOL = Object.values(ROSTER).filter((r) => !r.folk);
/** 계약 용병: 싸움 다섯 번 동안 자리를 채운다 */
const MERC = { n: ['까치', '너구리', '번개', '고등어', '벽돌', '우산', '막차', '새벽', '자정', '보름'], m: [['m1', 'm_nokrim'], ['w1', 's_nokrim'], ['m2', 'm_jeomchang'], ['w2', 's_jeomchang'], ['m1', 'm_gongdong'], ['w1', 's_gongdong']] };
for (let i = 0; i < 30; i++) { const [b, h] = MERC.m[i % 6], role = ['blade', 'shot', 'tank', 'mage', 'heal'][i % 5], q = i % 3; ROSTER['mc_' + i] = { id: 'mc_' + i, n: `용병 ${MERC.n[i % 10]}${['', ' 형님', ' 누님'][Math.floor(i / 10)]}`, t: '계약 용병', q, role, m: `hx_${b}+${h}#${[0x8a9ab0, 0xb0a080, 0x80b0a0][i % 3].toString(16)}`, p: h, c: 0xb0c0d0, merc: 1, say: '돈 받은 만큼은 합니다.' }; }

// ── 특산품: 강호에서 사거나 줍고, 서울에서 판다. 값은 날마다 다르고, 한꺼번에 많이 팔면 떨어진다
export const TRADE = {
  herb: ['산삼', 1200, 320, '삼백 년 묵었다. 서울의 병원들이 줄을 선다', 0], tea: ['운무차', 900, 240, '구름 위에서 딴 잎', 0], paper: ['비전 한지', 1600, 420, '물에 젖지 않는다', 0], silk: ['천잠사 비단', 3200, 900, '방검복보다 질기다', 1], wine: ['매화주', 2400, 680, '한 잔에 꽃이 핀다', 1], jade: ['한옥 노리개', 5200, 1700, '여름에도 차다', 2],
  sword: ['이름난 대장장이의 단검', 8000, 2900, '수집가가 제일 좋아한다', 2], incense: ['심신을 재우는 향', 6400, 2200, '불면의 도시에서 가장 비싸다', 3], porcelain: ['달빛 백자', 14000, 6500, '박물관이 전화를 건다', 4], elixir: ['영단 부스러기', 22000, 12000, '연구소가 그램으로 산다', 5] };
export const hold = (g) => 20 + 10 * (g.tower.rank || 0) + 5 * (g.tower.own?.lv || 0);
export const loadOf = (g) => Object.values(g.tower.cargo).reduce((a, b) => a + b, 0);
const seed = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h = Math.imul(h ^ (h >>> 13), 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
/** 오늘의 시세 0.7배에서 1.8배 */
export const rate = (id, now) => 0.7 + 1.1 * seed(now + '/' + id);
const book = (g, now) => (g.tower.sold?.d === now ? g.tower.sold : (g.tower.sold = { d: now, n: {} }));
/** n개를 팔 때 받는 돈. 많이 팔수록 하나의 값이 조금씩 내려간다 */
export function quote(g, id, n, now) { const from = book(g, now).n[id] || 0, p = TRADE[id][2] * rate(id, now); let s = 0; for (let i = 0; i < n; i++) s += p * Math.max(0.35, 1 - 0.012 * (from + i)); return Math.round(s); }
export function buyTrade(g, id, n) { const [, cost, , , need] = TRADE[id], room = hold(g) - loadOf(g), k = Math.min(n, room, Math.floor(g.hero.gold / cost)); if (g.hero.realm < need || k <= 0) return 0; g.hero.gold -= k * cost; g.tower.cargo[id] = (g.tower.cargo[id] || 0) + k; return k; }
export function sellTrade(g, id, n, now) { const T = g.tower, k = Math.min(n, T.cargo[id] || 0); if (k <= 0) return 0; const p = quote(g, id, k, now); book(g, now).n[id] = (T.sold.n[id] || 0) + k; if (!(T.cargo[id] -= k)) delete T.cargo[id]; T.won += p; return p; }
/** 강호의 장비는 서울에서 골동품이다 */
export const relicPrice = (i) => (i.god ? Math.round((i.paid || 0) * 0.3) : Math.round((40 + i.lv * 18) * [1, 2, 5, 14, 40][i.q] * (1 + (i.up || 0) * 0.12)));
export const junk = (g) => g.hero.bag.filter((i) => !i.lock);
export function sellGear(g, id) { const h = g.hero, i = h.bag.findIndex((b) => b.id === id); if (i < 0 || h.bag[i].lock) return 0; const [it] = h.bag.splice(i, 1), p = relicPrice(it); for (const x of it.gems || []) addGem(h, x); g.tower.won += p; return p; }
/** 강호에서 벤 적이 가끔 떨어뜨린다 */
export function forage(g, r) { if (r() > 0.012 || loadOf(g) >= hold(g)) return null; const l = Object.keys(TRADE).filter((k) => g.hero.realm >= TRADE[k][4]), k = l[Math.floor(r() * l.length)]; g.tower.cargo[k] = (g.tower.cargo[k] || 0) + 1; return k; }
/** 현세의 상점 */
export const MART = {
  stone: ['강화석 5개', 60, (g) => { g.hero.stones += 5; }], potion: ['금창약 5개', 40, (g) => { g.hero.potions += 5; }], ms: ['마정석 5개', 150, (g) => { g.tower.ms += 5; }], gem: ['보석 원석', 120, (g) => addGem(g.hero, randGem(g.rng, g.hero.lv + 10))],
  gear: ['경매장의 희귀 장비', 400, (g) => g.hero.stash(makeItem(g.hero.lv + 2, g.rng, { min: 3, luck: 0.15, like: g.weapon }), true)], tix: ['영웅 뽑기권 (강호)', 500, (g) => { g.free.hero = (g.free.hero || 0) + 1; }],
  /* 큰손의 진열장 */
  stones: ['강화석 100개', 1000, (g) => { g.hero.stones += 100; }], mss: ['마정석 100개', 2500, (g) => { g.tower.ms += 100; }], art: ['소장가가 내놓은 무공 비급', 5000, (g) => { g.due.push({ kind: 'book', i: 0, offer: g.hero.offer('book', g.rng, g.hero.lv) }); }],
  best: ['국보급 경매: 천하의 장비', 30000, (g) => g.hero.stash(makeItem(g.hero.lv + 4, g.rng, { min: 4, like: g.weapon }), true)], vital: ['재벌가의 보약 (공격력과 체력 1%, 영원히)', (g) => Math.round(1e4 * 1.15 ** (g.tower.vital || 0)), (g) => { g.tower.vital = (g.tower.vital || 0) + 1; g.hero.perm.atk += 0.01; g.hero.perm.hp += 0.01; g.fit(); }] };
export const LUX = ['stones', 'mss', 'art', 'best', 'vital'], VITAL = 50, martCost = (g, k) => (typeof MART[k][1] === 'function' ? MART[k][1](g) : MART[k][1]);
export const canMart = (g, k) => !!MART[k] && g.tower.won >= martCost(g, k) && !((k === 'gear' || k === 'best') && g.hero.bag.length >= 60) && !(k === 'vital' && (g.tower.vital || 0) >= VITAL);
export function buyMart(g, k) { if (!canMart(g, k)) return false; g.tower.won -= martCost(g, k); MART[k][2](g); return true; }

// ── 길드
export const FOUND = 300;
export function found(g, name) { const T = g.tower, n = String(name || '').trim().slice(0, 12); if (T.own || T.rank < 1 || T.won < FOUND || !n) return false; T.won -= FOUND; T.own = { n, lv: 1, fame: 0, men: {}, team: [], day: null, pity: 0, vil: {}, inv: 0, wins: 0, love: {}, ev: null }; return true; }
export const seatsOf = (g) => Math.min(MAX, 4 + 2 * ((g.tower.own?.lv || 1) - 1)), GLV = 9;
export const upCost = (g) => 400 * g.tower.own.lv ** 2, upFame = (g) => 10 * g.tower.own.lv * (g.tower.own.lv - 1);
export function upGuild(g) { const T = g.tower, o = T.own; if (!o || o.lv >= GLV || T.won < upCost(g) || o.fame < upFame(g)) return false; T.won -= upCost(g); o.lv++; g.fit(); return true; }
export const men = (g) => Object.keys(g.tower.own?.men || {}).filter((k) => ROSTER[k]);
export const manPow = (g, id) => { const m = g.tower.own.men[id], r = ROSTER[id]; return GRADE[r.q][1] * (1 + 0.12 * (m.star || 0)) * (1 + 0.05 * (m.lv - 1)); };
export const powOf = (g) => men(g).reduce((s, k) => s + manPow(g, k), 0);
const full = (g) => men(g).length >= seatsOf(g);
/** 한 사람을 들인다. 이미 있으면 별이 하나 오른다 */
export function join(g, id) { const o = g.tower.own, m = o?.men[id]; if (!o || !ROSTER[id]) return null; if (m) { if (m.star >= STARMAX) { g.tower.won += 100; return 'won'; } m.star = (m.star || 0) + 1; return 'star'; } if (full(g)) return null; o.men[id] = { lv: 1, star: 0, ...(ROSTER[id].merc ? { left: 5 } : {}) }; if (o.team.length < 3) o.team.push(id); g.fit(); return 'new'; }
export function leave(g, id) { const o = g.tower.own; if (!o?.men[id] || ROSTER[id].folk) return false; delete o.men[id]; o.team = o.team.filter((k) => k !== id); g.fit(); return true; }
/** 뽑기: 공고를 내면 지원자가 온다. 열 번 안에 A급, 마흔 번 안에 S급이 반드시 온다 */
export const PULL = 120, RATE = [0.45, 0.32, 0.17, 0.05, 0.01];
/** 하루 스무 장까지는 정가, 그 뒤로는 한 장마다 2%씩 비싸진다 */
export const pullCost = (g, now = '') => { const p = g.tower.own?.ads; return Math.round(PULL * 1.02 ** Math.max(0, (p?.d === now ? p.n : 0) - 19)); };
export function pull(g, r = g.rng, now = '') { const T = g.tower, o = T.own, cost = pullCost(g, now); if (!o || T.won < cost) return null; if (o.ads?.d !== now) o.ads = { d: now, n: 0 }; o.ads.n++; let q = 0, x = r(); for (; q < 4 && (x -= RATE[q]) > 0; q++); o.pity++; o.pa = (o.pa || 0) + 1; if (o.pity >= 40) q = Math.max(q, 3); else if (o.pa >= 10) q = Math.max(q, 2); const l = POOL.filter((p) => p.q === q), p = l[Math.floor(r() * l.length)]; T.won -= cost; if (q >= 3) o.pity = 0; if (q >= 2) o.pa = 0; let how = join(g, p.id); if (!how) { if ((o.wait ??= []).includes(p.id)) { T.won += 60; how = 'won'; } else { o.wait.push(p.id); how = 'wait'; } } return { id: p.id, how }; }
/** 오늘 길드 문을 두드린 사람 셋. 조건이 맞으면 바로 들어온다 */
export const PRICE = [90, 240, 700, 2400, 8000];
export function visitors(g, now) { const o = g.tower.own; if (!o) return []; if (o.day?.d !== now) { const top = Math.min(4, 1 + Math.floor(o.lv / 2)); o.day = { d: now, got: [], l: [0, 1, 2].map((i) => { const q = Math.min(top, Math.floor(seed(now + g.sect + i + 'q') ** 1.4 * (top + 1))), l = POOL.filter((p) => p.q === q); return l[Math.floor(seed(now + g.sect + i) * l.length)].id; }) }; } return [...new Set(o.day.l)]; }
export function hire(g, id, now) { const T = g.tower, o = T.own; if (!visitors(g, now).includes(id) || o.day.got.includes(id)) return null; const c = PRICE[ROSTER[id].q]; if (T.won < c || (full(g) && !o.men[id])) return null; T.won -= c; o.day.got.push(id); return join(g, id); }
export const MERCPAY = [30, 70, 160];
export function contract(g, q) { const T = g.tower, o = T.own; if (!o || full(g) || T.won < MERCPAY[q]) return null; const l = Object.values(ROSTER).filter((r) => r.merc && r.q === q && !o.men[r.id]); if (!l.length) return null; const p = l[Math.floor(g.rng() * l.length)]; T.won -= MERCPAY[q]; join(g, p.id); return p.id; }
export const trainCost = (g, id) => { const m = g.tower.own.men[id]; return Math.round(12 * m.lv * (1 + ROSTER[id].q * 0.6)); };
export function train(g, id) { const T = g.tower, m = T.own?.men[id]; if (!m || m.lv >= LVMAX) return false; const c = trainCost(g, id); if (T.won < c) return false; T.won -= c; m.lv++; g.fit(); return true; }
/** 돈이 닿는 데까지 낮은 사람부터 고르게 */
export function trainAll(g) { let n = 0; for (let k = 0; k < 400; k++) { const l = men(g).filter((i) => !ROSTER[i].merc && g.tower.own.men[i].lv < LVMAX).sort((a, b) => g.tower.own.men[a].lv - g.tower.own.men[b].lv); if (!l.length || !train(g, l[0])) break; n++; } return n; }
export function escort(g, id) { const o = g.tower.own, i = o.team.indexOf(id); if (i >= 0) o.team.splice(i, 1); else if (o.team.length < 3 && o.men[id]) o.team.push(id); else return false; return true; }
export function guildBuff(g) { const o = {}, T = g.tower; if (!T?.own) return o; const l = men(g); o.atk = 0.03 * powOf(g); for (const k of l) { const p = manPow(g, k), r = ROSTER[k].role; if (r === 'tank') o.hp = (o.hp || 0) + 0.12 * p; if (r === 'heal') o.regen = (o.regen || 0) + 0.002 * p; } return o; }

// ── 전쟁
/** 악당 길드 여섯. 셋째 판에서 우두머리와 싸우고, 이기면 그 길드의 에이스가 넘어온다 */
export const VILLAINS = [
  ['crow', '까마귀 상조', '남의 전리품을 대신 묻어 준다는 자들', 10, 'thug', 'agent', ['구대령', 'assassin', 'blade'], 9], ['pawn', '붉은 전당포', '빚 대신 능력을 가져간다', 30, 'raider', 'thug', ['전 여사', 'm_dangga', 'venom'], 17], ['mask', '무표정 극단', '게이트 안에서 사람을 배우로 쓴다', 60, 'cultist', 'assassin', ['연출가', 'jiangshi', 'yin'], 25],
  ['iron', '강철 노조', '문을 일부러 터뜨려 일감을 만든다', 100, 'scifi', 'bot_walk', ['공장장 마 씨', 'mech_a', 'fire'], 21], ['noble', '하늘 위 사교 모임', '도시 하나를 판돈으로 건다', 200, 'guard', 'terra', ['회장 유세환', 'm_jeonjin', 'yin'], 32], ['null', '이름 없는 자들의 길드', '명부에서 스스로를 지운 S급들', 400, 'soldier', 'ghost', ['영번', 'self', 'blade'], 35]]
  .map(([id, n, d, gate, a, b, [bn, bm, e], ace]) => { const K = { hp: 1.1, atk: 1.05, sp: 5.4, r: 1.9 }; FOES['vg_' + id + 0] = { n: n + ' 말단', m: a, e: 'fist', clip: a === 'scifi' || a === 'guard' ? 'stab' : 'chop', ...K }; FOES['vg_' + id + 1] = { n: n + ' 행동대', m: b, e: 'blade', clip: ['bot_walk', 'ghost'].includes(b) ? 'attack' : b === 'terra' ? 'stab' : 'sliceD', ...K, ...(b === 'ghost' ? { float: 0.8 } : {}), tint: [1.2, 0.8, 0.8] };
    FOES['vg_' + id] = { n: `${bn}`, t: `${n}의 우두머리`, m: bm, e, boss: 1, hp: 210, atk: 2.4, sp: 5.8, r: bm.startsWith('mech') ? 2.6 : 2.8, clip: bm.startsWith('mech') ? 'attack' : 'sliceD', s: bm.startsWith('mech') ? 1.5 : 1.3, moves: ['leap', 'fan', 'orbs', 'graves', 'call'], tint: [1.15, 0.75, 0.75] }; return { id, n, d, gate, ace: 'gm_' + ace, boss: 'vg_' + id, foes: ['vg_' + id + 0, 'vg_' + id + 1] }; });
/** 다른 차원의 침공 여덟. 수장의 방패는 스무 겹이고, 길드원 한 사람이 한 겹씩만 벗길 수 있다 */
export const INVADERS = [
  ['mirror', '거울 서울', '모든 것이 반대로 된 평행 우주', 30, ['vg_mask0', 'vg_crow1', 'hv_a00'], ['거울 협회장', 'agent', 'yin', 2.0], 1.7], ['iron', '태엽 우주', '별 하나가 통째로 시계인 곳', 100, 'a1', ['태엽 대제', 'mech_d', 'fire', 2.0], 2.3], ['saur', '운석이 빗나간 지구', '공룡이 우주선을 만든 곳', 150, 'a5', ['용왕 렉스 십구 세', 'trex', 'fire', 1.9], 2.8], ['hive', '한 사람의 우주', '모두가 같은 생각을 하는 곳', 200, 'a4', ['여왕, 곧 우리', 'spider', 'venom', 4.2], 3.4],
  ['tide', '가라앉은 우주', '바다가 하늘까지 찬 곳', 300, 'a3', ['심연의 제독', 'cthulhu', 'yin', 3.6], 4.0], ['oath', '맹세가 깨진 우주', '모든 영웅이 악당이 된 곳', 500, 'd1', ['마지막 영웅', 'm_magyo', 'fire', 1.9], 4.8], ['godless', '신을 잡아먹은 우주', '신전이 식당인 곳', 700, 'z0', ['미식가 황제', 'demon', 'fire', 3.6], 5.6], ['end', '끝난 우주들의 연합', '멸망한 우주 아흔아홉이 하나로 뭉친 군대', 900, 'z1', ['모든 끝의 나', 'self', 'yin', 1.9], 6.6]]
  .map(([id, n, d, gate, set, [bn, m, e, s], need]) => { const mech = m.startsWith('mech'), hum = /^(m_|self|agent)/.test(m); FOES['iv_' + id] = { n: bn, t: `${n}의 수장`, m, e, boss: 1, chief: 1, hp: 1, atk: 2.6, sp: 5.6, r: mech ? 2.8 : hum ? 3 : m === 'trex' ? 3.2 : 1.7, clip: m === 'agent' ? 'chop' : hum ? 'sliceD' : 'attack', s, moves: ['leap', 'beam', 'fan', 'orbs', 'graves'], tint: [1.2, 0.7, 1.1], ...(m === 'cthulhu' ? { float: 0.6 } : {}) }; return { id, n, d, gate, need, boss: 'iv_' + id, foes: Array.isArray(set) ? set : [0, 1, 2].map((i) => `hv_${set}${i}`) }; });
export const CLOCK = 180, WEIGH = 25; // 수장과 싸울 수 있는 시간, 수장이 나를 재는 시간(초)
const WIN = 104, TEAM = 15, BOOST = 6; // 딱 맞는 길드로 이기는 데 걸리는 시간, 전력 1의 몫, 약점을 아는 길드원의 피해 배율
const top = (T) => Math.max(T.top, T.best || 0), lvOf = (g) => Math.max(3, floorLv(top(g.tower)));
/** 전쟁 한 판의 밑그림. w: 'v'악당 길드 'i'침공 */
/** 이기면 받는 명성. 다시 이기면 처음의 절반 */
export const fameOf = (w, i, first) => Math.round((w === 'i' ? 600 + i * 200 : 300 + i * 120) * (first ? 1 : 0.5));
export function warOf(g, w, i, s = 0) { const d = (w === 'v' ? VILLAINS : INVADERS)[i], T = g.tower, o = T.own; if (!d || !o || top(T) < d.gate) return null; if (w === 'i' && i > o.inv) return null; const st = w === 'v' ? [['slay', 70, '기습을 되받아친다'], ['hold', 40, '길드 건물을 지킨다'], ['gate', 1, '우두머리']] : [['guard', 40, '하늘못을 지킨다'], ['slay', 110, '선봉을 무너뜨린다'], ['lord', 1, '수장과의 결전']], [kind, need, ttl] = st[s]; return { t: 'guild', w, i, s, kind, need, ttl, last: s === 2, lv: lvOf(g), band: 9, zone: w === 'i' ? 'siege' : ['tw1', 'tw4', 'tw7', 'tw3', 'tw8', 'tw9'][i], foes: d.foes, all: [...d.foes, d.boss], name: d.n, boss: s === 2 ? d.boss : null, first: w === 'v' ? !o.vil[d.id] : i === o.inv, ...(s === 2 && w === 'i' ? { limit: CLOCK } : {}) }; }
/** 전쟁에는 길드 모두가, 탑에는 뽑아 둔 셋이 함께 간다. 자리 번호는 여섯부터 */
export function crewOf(g, o, inTower, from = 6) { const G = g.tower.own; if (!G) return []; const l = o?.t === 'guild' ? men(g) : !o && inTower ? G.team.filter((k) => G.men[k]) : []; return l.slice(0, MAX).map((id, k) => { const r = ROSTER[id], far = r.role === 'shot' || r.role === 'mage'; return { id, i: from + k, gm: 1, m: manPow(g, id), d: { n: r.n, pic: r.p, c: r.c, star: 3 + (r.q > 2 ? 1 : 0), sk: SK[r.role][k % 2], clip: far ? ['cast'] : ['sliceD', 'sliceH', 'spin'], r: far ? 10 : 2.7, ranged: far, sp: 8.6 } }; }); }

/** 전쟁의 규칙 (World 에 섞는다) */
export const War = {
  startGuild(o) { this.pins = []; this.still = 0; this.halo = null; this.law = null; this.fl.name = o.name; this.shell = this.scale = null; if (o.kind === 'guard') this.setPins(); if (o.boss && o.w === 'i') { const b = this.boss, d = INVADERS[o.i]; b.hp = b.max = this.g.hero.atk * WIN * (18 + TEAM * d.need); b.atk *= 1.15; this.shell = new Set(); this.down = 9; this.scale = { t: 0, mine: 0, need: d.need, on: 0 }; } this.scene(`${o.w === 'v' ? 'vg' : 'iv'}_${(o.w === 'v' ? VILLAINS : INVADERS)[o.i].id}${o.s}`); },
  /** 수장의 방패: 처음 닿은 길드원마다 한 겹을 벗긴다. 스무 겹이 다 벗겨져야 온전히 다친다 */
  crack(f, by) { const S = this.shell; if (!S || !f.d.chief) return 1; if (by && !S.has(by)) { S.add(by); this.emit('crack', { n: S.size, x: f.x, z: f.z }); } return (0.22 + 0.78 * Math.min(1, S.size / MAX)) * (by ? BOOST : 1); },
  /** 저울: 처음 스물다섯 숨 동안 주인공이 얼마나 센지 재고, 그만큼 두꺼워진다. 그래서 길드가 강해야만 이긴다 */
  weigh(dt) { const S = this.scale, b = this.boss; if (!S || S.on || !b || b.born > 0) return; if ((S.t += dt) < WEIGH) return; S.on = 1; const a = this.g.hero.atk, m = Math.max(8, Math.min(90, S.mine / S.t / a)), lost = b.max - b.hp; b.max = a * WIN * (m + TEAM * S.need); b.hp = Math.max(b.max * 0.4, b.max - lost); this.emit('weighed', { m }); },
  /** 수장은 아홉 숨마다 길드원 셋을 쓰러뜨린다. 곁에 가면 바로 일으킨다 */
  stepGuild(dt) { if (this.fl.trial !== 'guild') return; this.weigh(dt); const P = this.P, l = this.friends.filter((a) => a.gm); for (const a of l) if (a.out > 0 && ((a.out -= dt) <= 0 || Math.hypot(a.x - P.x, a.z - P.z) < 1.6)) { a.out = 0; this.emit('fx', { fx: 'heal', x: a.x, z: a.z, r: 2, e: 'fist' }); } if (!this.shell || !this.boss || this.boss.st === 'dead' || this.boss.born < 0) return; if ((this.down -= dt) > 0) return; this.down = 9; const up = l.filter((a) => !(a.out > 0)), r = this.g.rng, heal = l.some((a) => ROSTER[a.id].role === 'heal'); for (let k = 0; k < 3 && up.length; k++) { const a = up.splice(Math.floor(r() * up.length), 1)[0]; a.out = heal ? 6 : 10; this.emit('fx', { fx: 'burst', x: a.x, z: a.z, r: 2.6, e: this.boss.d.e, foe: 1 }); } this.emit('downed', { n: 3 }); },
  endGuild(ok) { const g = this.g, T = g.tower, o = T.own, h = g.hero, f = this.fl, D = (f.w === 'v' ? VILLAINS : INVADERS)[f.i], e = { ok, t: 'guild', w: f.w, i: f.i, s: f.s, last: f.last, first: f.first, won: 0, fame: 0, ace: null }; if (!ok && f.limit && f.t > f.limit) { e.late = 1; f.st = 'done'; this.boss = null; this.shell = this.scale = null; this.foes.length = this.areas.length = this.pending.length = 0; this.openDoor(); this.emit('trial', e); return; } if (!ok) { this.emit('trial', e); return this.startTrial({ ...f.o }); } f.st = 'done'; this.boss = null; this.pins = []; this.shell = null; this.openDoor(); h.hp = h.maxHp; h.mp = h.maxMp; const k = f.w === 'i' ? 3 : 1; e.won = Math.round((f.last ? 220 : 60) * k * (1 + f.i * 0.7) * (f.first ? 1 : 0.35)); T.won += e.won;
    if (f.last) { e.fame = fameOf(f.w, f.i, f.first); o.fame += e.fame; o.wins++; T.ms += e.ms = (f.first ? 20 : 4) * k; if (f.w === 'v') { if (f.first && !o.men[D.ace]) e.ace = join(g, D.ace) ? D.ace : ((o.wait ??= []).push(D.ace), null); o.vil[D.id] = (o.vil[D.id] || 0) + 1; } else if (f.first) { o.inv++; T.extra += 3; } for (const id of men(g)) { const m = o.men[id]; if (m.left && !--m.left) { leave(g, id); (e.gone ??= []).push(ROSTER[id].n); } } }
    g.fit(); const up = h.gain(Math.round((2 + f.lv * 1.2) * 20 * k)); this.emit('trial', e); if (up) this.emit('level', { up }); if (f.last) this.scene(`${f.w === 'v' ? 'vg' : 'iv'}_${D.id}e`); } };
/** 자리가 없어 기다리던 에이스를 들인다 */
export function admit(g) { const o = g.tower.own, l = []; for (const id of [...(o?.wait || [])]) if (join(g, id)) { o.wait.splice(o.wait.indexOf(id), 1); l.push(id); } return l; }
