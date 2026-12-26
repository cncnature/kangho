// 현세계: 서울과 심연의 탑. 레벨은 하나뿐이라 강호에서 자란 만큼 서울의 몸도 강하고, 탑에서 얻은 힘도 강호에서 그대로 쓴다.
import { FOES, ZONES, SKILLS, skMul, skCd } from './data.js'; import { SECTS } from './sects.js'; import { makeItem } from './hero.js'; import { randGem } from './forge.js'; import { SCENES } from './more/abyss.js'; import { EXAMS, crossFresh, statCap, walk, breakOath, findRelic, riftDay, twinOf, twinPay, TWIN } from './cross.js'; import { realmFresh, realmKinds, prowler } from './realms.js';
const TAU = Math.PI * 2, hyp = Math.hypot, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const TOP = 100, OPEN = 5; // 마지막 층, 서울로 가는 문이 열리는 단
// ── 층
const KIND = { b: { hp: 1.05, atk: 1.05, sp: 5.2, r: 1.8 }, f: { hp: 0.85, atk: 0.95, sp: 5.4, r: 1.7, float: 0.8 }, h: { hp: 2.6, atk: 1.5, sp: 4.0, r: 2.3 } };
const foe = (id, n, m, e, k, tint, s, o = {}) => { FOES[id] = { n, m, e, clip: 'attack', ...KIND[k], tint, ...(s ? { s } : {}), ...o }; return id; };
const lord = (id, n, m, e, hp, s, r, moves, o = {}) => { FOES[id] = { n, m, e, boss: 1, hp, atk: 2.5, sp: 5.2, r, clip: 'attack', s, moves, ...o }; return id; };
/** [이름, 설명, 적 셋, 다섯째 층의 수문장, 열째 층의 층주] */
const BANDS = [
  ['끊긴 막차', '열차가 오지 않는 지하 승강장', [foe('tw_rat', '선로 쥐', 'rat', 'venom', 'b', [0.75, 0.8, 1.05], 1.6), foe('tw_rider', '막차의 승객', 'jiangshi', 'yin', 'b', [0.7, 0.85, 1.1], 0, { clip: 'raise', hop: 1 }), foe('tw_spider', '터널 거미', 'spider', 'venom', 'h', [0.6, 0.6, 0.95], 1.9)], lord('tw_g5', '알 낳는 어둠', 'spider', 'venom', 120, 3.4, 1.4, ['graves', 'call', 'orbs'], { tint: [0.9, 0.4, 1.3] }), lord('tw_g10', '백골 역장', 'skelwar', 'blade', 190, 2.0, 1.8, ['fan', 'graves', 'leap'], { tint: [0.75, 0.9, 1.3] })],
  ['가라앉은 강변', '강물이 천장까지 찬 산책로', [foe('tw_crab', '난간 집게', 'crab', 'fist', 'b', [0.5, 0.9, 1.4], 1.2), foe('tw_deep', '물에 잠긴 이', 'alien', 'yin', 'b', [0.6, 1.0, 1.3]), foe('tw_toad', '다리 밑 두꺼비', 'frog', 'venom', 'h', [0.6, 1.1, 0.9], 3)], lord('tw_g15', '교각을 쥔 집게', 'crab', 'fist', 130, 3.4, 1.4, ['fan', 'leap', 'graves'], { tint: [0.4, 0.8, 1.5] }), lord('tw_g20', '강바닥의 큰 눈', 'cthulhu', 'yin', 205, 2.6, 1.7, ['orbs', 'beam', 'call'], { tint: [0.5, 0.9, 1.5], float: 0.6 })],
  ['불 켜진 병동', '아무도 퇴원하지 못한 밤', [foe('tw_ghost', '호출벨 귀신', 'ghost', 'yin', 'f', [0.7, 1.3, 1.15]), foe('tw_ward', '부적 붙은 환자', 'jiangshi', 'venom', 'b', [0.8, 1.15, 0.95], 0, { clip: 'raise', hop: 1 }), foe('tw_skull', '떠도는 진료 기록', 'skull', 'fire', 'f', [0.8, 1.3, 1.1], 1.2)], lord('tw_g25', '당직 귀신', 'ghost', 'yin', 135, 2.8, 1.6, ['orbs', 'call', 'graves'], { tint: [0.6, 1.4, 1.2], float: 0.7 }), lord('tw_g30', '초록 등의 의사', 'jiangshi', 'venom', 215, 2.0, 1.8, ['graves', 'beam', 'call'], { clip: 'slam', tint: [0.65, 1.3, 0.8] })],
  ['주인 없는 공장', '탑이 스스로 병기를 찍어 내는 곳', [foe('tw_walk', '두 발 순찰기', 'bot_walk', 'fist', 'b', [1, 1, 1]), foe('tw_fly', '감시 비행기', 'bot_fly', 'fire', 'f', [1, 1, 1], 0, { float: 1.1 }), foe('tw_big', '하역 기계', 'bot_big', 'fist', 'h', [1, 1, 1])], lord('tw_g35', '쇠머리 경비장', 'mech_b', 'fire', 145, 1.35, 2.6, ['fan', 'leap', 'beam']), lord('tw_g40', '초록 갑주 삼식', 'mech_a', 'blade', 225, 1.45, 2.7, ['beam', 'fan', 'leap', 'call'])],
  ['모래에 묻힌 도심', '십 년 전 토벌대가 사라진 거리', [foe('tw_soldier', '돌아오지 않은 토벌대', 'soldier', 'fire', 'b', [1.2, 1.0, 0.75], 0, { clip: 'chop' }), foe('tw_raptor', '모래 사냥꾼', 'raptor', 'fist', 'b', [1.2, 0.95, 0.6], 0.8), foe('tw_cactus', '신호등을 삼킨 선인장', 'cactus', 'venom', 'h', [1.2, 1.0, 0.6], 1.5)], lord('tw_g45', '도심의 폭군', 'trex', 'fire', 155, 1.3, 3.2, ['leap', 'fan', 'graves'], { tint: [1.2, 0.9, 0.6] }), lord('tw_g50', '토벌대장의 빈 갑주', 'warlord', 'fist', 235, 1.6, 2.4, ['leap', 'fan', 'beam', 'call'], { clip: 'slam', tint: [1.2, 1.0, 0.75] })],
  ['얼어붙은 송신탑', '아무도 듣지 않는 방송이 이어지는 눈밭', [foe('tw_husky', '잡음 늑대', 'husky', 'yin', 'b', [0.8, 1.1, 1.5]), foe('tw_bat', '서리 전파', 'bat', 'yin', 'f', [0.7, 1.2, 1.8]), foe('tw_yeti', '철탑 설인', 'yeti', 'yin', 'h', [0.8, 1.05, 1.4], 1.2)], lord('tw_g55', '눈 덮인 철탑지기', 'yeti', 'yin', 165, 2.6, 1.7, ['leap', 'graves', 'fan'], { tint: [0.7, 1.0, 1.5] }), lord('tw_g60', '전파를 먹는 이무기', 'dragon', 'yin', 250, 3.0, 1.6, ['beam', 'orbs', 'graves', 'call'], { tint: [0.6, 0.9, 1.8], float: 0.8 })],
  ['붉은 달의 서고', '읽은 사람을 읽는 책들의 방', [foe('tw_imp', '금서의 활자', 'demon', 'fire', 'b', [1.3, 0.55, 0.65]), foe('tw_fox', '밤을 넘기는 여우', 'fox', 'yin', 'b', [0.6, 0.35, 0.9]), foe('tw_eye', '행간의 눈', 'cthulhu', 'yin', 'f', [1.3, 0.45, 0.8], 0.8)], lord('tw_g65', '찢긴 장의 악귀', 'demon', 'fire', 170, 2.6, 1.7, ['fan', 'orbs', 'leap'], { tint: [1.5, 0.45, 0.55] }), lord('tw_g70', '책을 먹는 키다리', 'tall', 'yin', 260, 2.0, 2.0, ['graves', 'beam', 'orbs', 'call'], { tint: [1.1, 0.5, 0.9] })],
  ['고동치는 심장부', '바닥 아래로 고동이 들리는 곳', [foe('tw_walk2', '붉은 순찰기', 'bot_walk', 'fire', 'b', [1.3, 0.45, 0.4]), foe('tw_guard', '탑지기 창병', 'scifi', 'blade', 'b', [1.3, 0.7, 0.7], 0, { clip: 'stab', r: 2.4 }), foe('tw_big2', '심장 하역기', 'bot_big', 'fire', 'h', [1.3, 0.45, 0.4], 1.15)], lord('tw_g75', '푸른 톱날 사식', 'mech_c', 'blade', 180, 1.45, 2.7, ['leap', 'fan', 'beam'], { tint: [1.1, 0.8, 0.8] }), lord('tw_g80', '심장을 지키는 오식', 'mech_d', 'fire', 270, 1.7, 2.7, ['beam', 'leap', 'orbs', 'call'], { tint: [1.35, 0.6, 0.55] })],
  ['강호의 잔상', '탑이 베껴 둔 또 하나의 무림', [foe('tw_cult', '이름 잃은 신도', 'cultist', 'yin', 'b', [0.8, 0.8, 1.5], 0, { clip: 'sliceD' }), foe('tw_terra', '빛바랜 토용', 'terra', 'fist', 'b', [0.75, 0.9, 1.4], 0, { clip: 'stab', r: 2.5 }), foe('tw_knife', '발소리 없는 잔상', 'assassin', 'blade', 'b', [0.7, 0.8, 1.5], 0, { clip: 'stab', sp: 5.8 })], lord('tw_g85', '잊힌 여제', 'jinryeong', 'fist', 190, 1.35, 3.0, ['beam', 'graves', 'orbs', 'call'], { clip: 'spin', tint: [0.75, 0.85, 1.4] }), lord('tw_g90', '먼저 오른 자 진무영', 'jin', 'blade', 285, 1.2, 3.0, ['leap', 'fan', 'beam', 'orbs'], { clip: 'sliceD', sp: 6.4 })],
  ['심연', '위도 아래도 없는 마지막 층계', [foe('tw_dark', '이름 없는 그림자', 'demon', 'yin', 'b', [0.35, 0.3, 0.7]), foe('tw_void', '심연의 눈', 'cthulhu', 'yin', 'f', [0.4, 0.3, 0.9], 0.9), foe('tw_wyrm', '빛을 삼킨 이무기', 'dragon', 'yin', 'h', [0.35, 0.35, 0.9], 1.6)], lord('tw_g95', '문을 삼킨 자', 'cthulhu', 'yin', 200, 3.2, 1.7, ['orbs', 'beam', 'graves', 'call'], { tint: [0.45, 0.3, 1.1], float: 0.7 }), lord('tw_g100', '탑이 베낀 나', 'self', 'yin', 420, 1.3, 3.0, ['leap', 'beam', 'fan', 'orbs', 'graves', 'call'], { clip: 'sliceD', sp: 6.6, atk: 2.9, tint: [0.45, 0.4, 0.95] })]];
export const ACTS = [[0, '닫힌 문', '돌아갈 길이 없는 강호'], [1, 'F급의 귀환', '십 년 만에 눈을 뜬 몸'], [21, '인연의 무게', '두 세계에 사는 얼굴들'], [61, '두 세계의 균열', '강호를 훔친 탑'], [91, '문의 진실', '마지막 한 사람']];
export const actOf = (n) => ACTS.findLastIndex(([f]) => n >= f);
export const KINDS = { slay: ['섬멸', '몰려드는 것을 모두 벤다'], maze: ['미궁', '봉인석 셋을 깨고 문을 찾는다'], hold: ['생존', '문이 열릴 때까지 버틴다'], gate: ['수문장', '문을 지키는 것을 쓰러뜨린다'], lord: ['층주', '이 층계의 주인을 꺾는다'], link: ['연계', '서로 다른 기술을 이어 연계를 터뜨린다'], guard: ['방어', '하늘못 셋을 지킨다. 하나라도 남아야 한다'] };
const ORDER = ['lord', 'slay', 'maze', 'slay', 'hold', 'gate', 'maze', 'slay', 'hold', 'maze'];
export const bandOf = (n) => Math.floor(((n - 1) % TOP) / 10), zoneOf = (n) => 'tw' + bandOf(n);
export const floorLv = (n) => Math.round(n <= TOP ? 3 + n * 0.9 : 93 + (n - TOP) * 0.7);
export function floorOf(n) { const b = BANDS[bandOf(n)], kind = ORDER[n % 10]; return { n, kind, band: bandOf(n), name: b[0], foes: b[2], boss: kind === 'gate' ? b[3] : kind === 'lord' ? b[4] : null, lv: floorLv(n), hist: n % 10 === 3 || n % 10 === 7 }; }
// ── 서울 사람들. 강호에서 본 얼굴이 이곳에도 산다. m 은 '몸+머리'
export const FOLK = {
  guide: { n: '홍이연', t: '헌터 협회 조사관', m: 'hx_suit+inn', x: -5.2, z: -9.5, yaw: 0.5, open: 'gate' }, maker: { n: '단아람', t: '헌터 장비 공방', m: 'hx_work+smith', x: -12.5, z: 1.5, yaw: 1.3, shop: 'smith' }, lab: { n: '서하은', t: '마정석 연구원', m: 'hx_lab+healer', x: 12.5, z: 1.5, yaw: -1.3, open: 'stone' },
  bum: { n: '노 씨', t: '탑 앞에 사는 노인', m: 'master', x: 6.2, z: -11, yaw: -0.5 }, moon: { n: '묘월', t: '두 세계의 신비상인', m: 'merchant', x: 7.8, z: 11.5, yaw: -2.2, shop: 'merchant' } };
ZONES.seoul = { n: '서울, 탑 앞 광장', sub: '강물 위로 탑이 솟은 지 십 년', lv: 0, R: 34, safe: 1, modern: 1, theme: 'seoul', npcs: FOLK };
/** 도입부: 십 년 전, 탑이 솟은 서울. 새 캐릭터는 여기서 시작한다 */
export const DAWN = { lead: { n: '홍련', t: '첫 토벌대 부대장', m: 'hx_suit+inn', p: 'f_guide', x: 0, z: -11, yaw: 0 } };
ZONES.dawn = { ...ZONES.seoul, n: '십 년 전, 서울', sub: '강 한가운데에 탑이 솟은 해', npcs: DAWN };
export const PRO = { t: 'pro', kind: 'slay', need: 12, lv: 1, band: 0 }, HOLD = 25;
BANDS.forEach(([n, sub, foes, , boss], i) => { ZONES['tw' + i] = { n: '심연의 탑 ' + n, sub, lv: 3 + i * 9, R: 31, tower: 1, modern: 1, theme: 'tw' + i, foes, boss }; });
// ── 탑에서 깨치는 무공
const TS = {
  tw_step: { n: '문 사이 걷기', e: 'yin', c: 0x6ab8ff, mp: 16, cd: 5, mul: 3.4, clip: 'sliceH', d: '앞으로 파고들며 그림자 다섯이 뒤따라 벤다.', acts: [{ a: 'dash', len: 7, r: 1.6, k: 0.5 }, { a: 'shades', n: 5, r: 2.6, k: 0.42, d: 0.1 }] },
  tw_rain: { n: '검은 유성우', e: 'fire', c: 0x7a5cff, mp: 34, cd: 12, mul: 6.4, clip: 'slam', d: '탑 꼭대기에서 별을 끌어내려 둥글게 떨어뜨린다.', acts: [{ a: 'pillars', n: 8, ring: 4.6, r: 2.6, k: 0.3, d: 0.3 }, { a: 'meteor', r: 6.5, k: 0.8, d: 0.9 }] },
  tw_pull: { n: '허공섭물', e: 'fist', c: 0x5fe0ff, mp: 30, cd: 11, mul: 6.0, clip: 'raise', d: '둘레의 적을 한 점으로 끌어모아 터뜨린다.', acts: [{ a: 'field', at: 'target', r: 9, k: 0.05, life: 1.4, tick: 0.2, pull: 13, f: 'tornado' }, { a: 'nova', at: 'target', r: 8.5, k: 0.85, kb: 13, up: 8, d: 1.5 }] },
  tw_storm: { n: '백 개의 문', e: 'blade', c: 0x58c8ff, mp: 40, cd: 16, mul: 9.0, clip: 'raise', d: '하늘에 문이 열리고 벼락 같은 칼이 쏟아진다.', acts: [{ a: 'storm', n: 18, r: 12, k: 0.14, gap: 0.09 }, { a: 'nova', r: 9, k: 0.3, kb: 8, up: 5, d: 1.9 }] },
  tw_end: { n: '심연 가르기', e: 'blade', c: 0x8a6cff, mp: 52, cd: 22, mul: 13, clip: 'slam', d: '하늘만 한 칼을 내리꽂고, 갈라진 틈으로 한 번 더 벤다.', acts: [{ a: 'bigsword', r: 8, k: 0.7, d: 0.7 }, { a: 'beam', w: 2.4, len: 24, k: 0.35, n: 3, gap: 0.18, d: 1.1, jitter: 0.5 }] } };
for (const k in TS) SKILLS[k] = { ...TS[k], sect: 'tower' };
export const GIFT = { 10: 'tw_step', 30: 'tw_rain', 50: 'tw_pull', 70: 'tw_storm', 90: 'tw_end' };
// ── 성장
export const STATS = { str: ['근력', '공격력', { atk: 0.0025 }], vit: ['체력', '최대 체력, 방어', { hp: 0.004, def: 0.002 }], agi: ['민첩', '공격 속도, 회피', { haste: 0.0012, dodge: 0.0005 }], int: ['지능', '내공, 재사용 시간', { mp: 0.004, cdr: 0.0008 }], sen: ['감각', '치명타 확률과 피해', { crit: 0.0012, critd: 0.003 }] };
export const PT = 3;
export const RANKS = [['F', 0], ['E', 5], ['D', 15], ['C', 30], ['B', 45], ['A', 65], ['S', 85], ['측정 불가', 100]];
export const rankOf = (top) => RANKS.findLastIndex(([, n]) => top >= n), tierOf = (g) => Math.min(3, 1 + (g.tower.rank >> 1));
/** 다음 심사를 볼 자격이 있으면 그 등급의 번호 */
export const examFor = (g) => (g.tower.rank < rankOf(g.tower.top) ? g.tower.rank + 1 : 0);
export const examOf = (i) => ({ t: 'exam', i, lv: floorLv(Math.max(3, RANKS[i][1])), band: bandOf(Math.max(1, RANKS[i][1])), ...EXAMS[i] });
export const fresh = () => ({ top: 0, at: 1, ms: 0, ab: 0, st: {}, extra: 0, men: [], squad: [], arts: {}, day: null, seen: {}, echo: { m: 0, h: 0 }, rank: 0, wins: 0, ...crossFresh(), ...realmFresh() });
export const points = (g) => PT * (g.hero.lv - 1) + g.tower.extra, spent = (g) => Object.values(g.tower.st).reduce((a, b) => a + b, 0), left = (g) => points(g) - spent(g);
export function addStat(g, k, n = 1) { n = Math.min(n, left(g), statCap(g) - (g.tower.st[k] || 0)); if (n < 1 || !STATS[k]) return false; g.tower.st[k] = (g.tower.st[k] || 0) + n; g.fit(); return true; }
export function evenStat(g) { const l = Object.keys(STATS), c = statCap(g); for (let n = left(g); n > 0; n--) { const k = l.reduce((a, b) => ((g.tower.st[b] || 0) < (g.tower.st[a] || 0) ? b : a)); if ((g.tower.st[k] || 0) >= c) break; g.tower.st[k] = (g.tower.st[k] || 0) + 1; } g.fit(); }
export function resetStat(g) { g.tower.st = {}; g.fit(); }
export const absorbCost = (g) => 6 + g.tower.ab * 3;
/** 마정석을 단전에 녹인다: 두 세계 어디서나 이어지는 힘 */
export function absorb(g) { const c = absorbCost(g); if (g.tower.ms < c) return false; g.tower.ms -= c; g.tower.ab++; g.fit(); return true; }
/** 현세계에서 얻은 모든 힘을 한 벌의 보너스로 */
export function towerBuff(g) { const o = {}, T = g.tower; if (!T) return o; for (const k in T.st) for (const b in STATS[k]?.[2]) o[b] = (o[b] || 0) + STATS[k][2][b] * T.st[k]; if (T.ab) { o.atk = (o.atk || 0) + T.ab * 0.006; o.hp = (o.hp || 0) + T.ab * 0.006; } return o; }
// ── 그림자 문파: 꺾은 수문장이 제자로 들어온다. 무공은 스승인 내가 가르친다
export const seats = (g) => (g.tower.top >= 60 ? 3 : g.tower.top >= 30 ? 2 : g.tower.men.length ? 1 : 0);
export const teachable = (g) => Object.keys(g.hero.skills).filter((k) => SKILLS[k]?.acts);
export const manMul = (g, t) => { const l = g.tower.arts[t] && g.hero.skills[g.tower.arts[t]] || 0; return 0.42 + 0.003 * Math.min(100, g.tower.men.indexOf(t) >= 0 ? floorFrom(t) : 0) + (l ? skMul(l) * 0.06 : 0); };
const floorFrom = (t) => +t.slice(4) || 1;
export function deploy(g, t) { const s = g.tower.squad, i = s.indexOf(t); if (i >= 0) { s.splice(i, 1); return true; } if (!g.tower.men.includes(t) || s.length >= seats(g)) return false; s.push(t); return true; }
export function teach(g, t, id) { if (!g.tower.men.includes(t) || (id && !teachable(g).includes(id))) return false; if (id) g.tower.arts[t] = id; else delete g.tower.arts[t]; return true; }
/** 데리고 다니는 제자. 자리 번호는 영웅 둘과 신수 다음이다 */
export function disciples(g) { return g.tower.squad.slice(0, seats(g)).map((t, k) => { const d = FOES[t], own = d.clip === 'attack', id = g.tower.arts[t]; return { id: t, man: 1, i: 3 + k, pet: own ? 1 : 0, m: manMul(g, t), d: { n: d.n, c: SKILLS[id]?.c ?? 0x5aa8ff, star: 4, sk: id || null, clip: [d.clip], r: Math.max(2.4, d.r * d.s * 0.6), sp: 8.4, fly: d.float || 0, s: Math.max(0.9, d.s * 0.55) } }; }); }
// ── 두 세계의 공명과 날마다 하는 수련
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export const DAILY = [['g', '강호에서 적 베기', 120], ['t', '탑에서 적 베기', 120], ['f', '탑의 층 오르기', 3]];
export function daily(g, now = today()) { const T = g.tower; if (T.day?.d !== now) T.day = { d: now, g: 0, t: 0, f: 0, got: false }; return T.day; }
export const dayDone = (g) => DAILY.every(([k, , n]) => (daily(g)[k] || 0) >= n);
export function dayPay(g) { const d = daily(g); if (d.got || !dayDone(g)) return false; d.got = true; g.tower.extra += 2; g.tower.ms += 12; g.hero.stones += 3; return true; }
export const unlocked = (g) => g.hero.lv >= OPEN;
// ── 미궁: 6×6 방. 벽을 얇게, 길을 넓게 잡아 무리와 싸울 수 있게 한다
const N = 13, WALL = 1.4, ROOM = 6.6, SZ = Array.from({ length: N }, (_, i) => (i % 2 ? ROOM : WALL)), HALF = SZ.reduce((a, b) => a + b, 0) / 2, EDGE = SZ.reduce((l, s) => [...l, l.at(-1) + s], [-HALF]), MID = SZ.map((s, i) => EDGE[i] + s / 2);
export const MAZE = { N, SZ, MID, HALF, EDGE };
const tile = (v) => { let i = 0; while (i < N - 1 && v >= EDGE[i + 1]) i++; return i; };
export function carve(r) {
  const w = new Uint8Array(N * N).fill(1), seen = new Set(), at = (i, j) => j * N + i, st = [[1, N - 2]]; w[at(1, N - 2)] = 0; seen.add(at(1, N - 2));
  while (st.length) { const [i, j] = st.at(-1), o = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => i + a > 0 && j + b > 0 && i + a < N && j + b < N && !seen.has(at(i + a, j + b))); if (!o.length) { st.pop(); continue; } const [a, b] = o[Math.floor(r() * o.length)]; w[at(i + a / 2, j + b / 2)] = 0; w[at(i + a, j + b)] = 0; seen.add(at(i + a, j + b)); st.push([i + a, j + b]); }
  for (let k = 0; k < 9; k++) { const i = 1 + Math.floor(r() * (N - 2)), j = 1 + Math.floor(r() * (N - 2)); if ((i + j) % 2) w[at(i, j)] = 0; } // 돌아가는 길을 몇 군데 튼다
  const m = { w, at, flow: new Map() }, d = flow(m, 1, N - 2), rooms = []; for (let j = 1; j < N; j += 2) for (let i = 1; i < N; i += 2) rooms.push({ i, j, x: MID[i], z: MID[j], d: d[at(i, j)] }); rooms.sort((a, b) => b.d - a.d); m.start = rooms.at(-1); m.goal = rooms[0]; m.rooms = rooms; const s = []; for (const q of rooms.slice(1)) if (s.length < 3 && q.d > 3 && [m.goal, ...s].every((o) => Math.abs(o.i - q.i) + Math.abs(o.j - q.j) > 4)) s.push(q); for (const q of rooms.slice(1)) if (s.length < 3 && !s.includes(q) && q !== m.start) s.push(q); m.seals = s; return m; }
function flow(m, i, j) { const k = m.at(i, j); let d = m.flow.get(k); if (d) return d; d = new Int16Array(N * N).fill(999); d[k] = 0; const q = [[i, j]]; for (let h = 0; h < q.length; h++) { const [a, b] = q[h], v = d[m.at(a, b)] + 1; for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) { const o = m.at(x, y); if (x < 0 || y < 0 || x >= N || y >= N || m.w[o] || d[o] <= v) continue; d[o] = v; q.push([x, y]); } } m.flow.set(k, d); return d; }

// ── 탑의 규칙 (World 에 섞는다)
export const Tower = {
  /** 이곳에서 만날 수 있는 모든 것: 화면이 모델을 미리 받는다 */
  climbers() { const t = this.g.trial; if (t?.t === 'realm') return realmKinds(this.g, t); if (t) return [...(t.from ? ZONES[t.from].foes : BANDS[t.band][2]), ...(t.boss ? [t.boss] : [])]; const b = BANDS[bandOf(this.g.tower.at)], s = this.rival(), p = prowler(this.g, bandOf(this.g.tower.at) * 10 + 1); return [...b[2], b[3], b[4], ...(s ? ['d_' + s] : []), ...(p ? [p] : [])]; },
  /** 강호에서 가장 깊은 원한을 산 문파 */
  rival() { const g = this.g, l = Object.entries(g.grudge).filter(([s, n]) => n >= 5 && s !== g.sect && FOES['d_' + s]).sort((a, b) => b[1] - a[1]); return l[0]?.[0] ?? null; },
  startFloor(n) {
    const g = this.g, T = g.tower, F = floorOf(n), P = this.P; T.at = n; this.lv = F.lv; this.foes.length = 0; this.areas.length = 0; this.pending.length = 0; this.drops = this.drops.filter((d) => d.kind !== 'rice'); this.boss = null; this.maze = null; this.stones = []; this.door = null; this.pins = []; this.law = null; this.halo = null;
    const f = this.fl = { ...F, st: 'go', t: 0, got: 0, need: 0, wave: 0 }; P.x = 0; P.z = 9; P.yaw = Math.PI; P.kx = P.kz = 0; P.inv = 1.6;
    if (F.kind === 'slay') { f.need = 34 + F.band * 4; f.prowl = prowler(g, n); } else if (F.kind === 'hold') f.need = 40 + F.band; else if (F.kind === 'maze') { this.mazed(f); }
    else { const b = this.spawn(F.boss, 0, -12, { aggro: true, hpk: n > TOP ? 1 + (n - TOP) * 0.01 : 1 }); b.yaw = 0; b.cd = 2; b.born = 1; this.boss = b; f.need = 1; this.emit('boss', { type: b.type, id: b.id, say: null, tower: n }); }
    for (const a of this.friends) { a.x = P.x + (a.i % 2 ? 1.6 : -1.6); a.z = P.z + 1.5; } this.emit('floor', { n, kind: F.kind }); this.scene(F.boss ? 'b' + n : 'f' + n); },
  /** 미궁을 새로 세운다 */
  mazed(f) { const g = this.g, P = this.P, m = this.maze = carve(g.rng); P.x = m.start.x; P.z = m.start.z; f.need = 3; this.stones = m.seals.map((s, i) => ({ i, x: s.x, z: s.z, t: 0, on: false })); this.door = { x: m.goal.x, z: m.goal.z, on: false }; const k = clamp(Math.floor((this.max - 12) / 35), 2, 4); for (const q of m.rooms) if (q !== m.start) for (let i = 0; i < k; i++) { const a = g.rng() * TAU, d = 0.6 + g.rng() * 1.9; this.spawn(this.kind(), q.x + Math.sin(a) * d, q.z + Math.cos(a) * d, { elite: i === 0 && m.seals.includes(q) }); } },
  /** 승급 심사나 돌발 게이트, 세계의 탑과 침공. 탑의 방 하나를 빌려 쓰고, 끝나면 서울로 돌아간다 */
  startTrial(o) { const P = this.P, foes = o.foes ?? (o.from ? ZONES[o.from].foes : BANDS[o.band][2]); this.foes.length = this.areas.length = this.pending.length = 0; this.boss = this.maze = this.door = null; this.stones = []; this.lv = o.lv; this.fl = { ...o, o, trial: o.t, n: 0, foes, name: o.from ? ZONES[o.from].n : o.t === 'pro' ? BANDS[0][0] : '협회 심사장', st: 'go', t: 0, got: 0, wave: 0, hist: false }; this.mut = o.mut || null; P.x = 0; P.z = 9; P.yaw = Math.PI; P.kx = P.kz = 0; P.inv = 1.6; if (o.kind === 'maze') this.mazed(this.fl); if (o.t === 'realm') this.muster(); for (const a of this.friends) { a.x = P.x + (a.i % 2 ? 1.6 : -1.6); a.z = P.z + 1.5; } if (o.boss) { const b = this.spawn(o.boss, 0, -10, { aggro: true }); b.yaw = 0; b.cd = 2; b.born = 1; this.boss = b; this.emit('boss', { type: b.type, id: b.id, say: null, tower: 1, trial: 1 }); } this.emit('floor', { n: 0, kind: o.kind, trial: o.t }); if (o.t === 'realm') return this.startRealm(o); this.scene(o.t === 'exam' ? 'x' + o.i : o.t === 'pro' ? 'p3' : 'rift'); },
  /** 도입부의 끝: 문이 닫히고 탑이 짐꾼을 삼킨다. 쓰러져도 같은 곳으로 떨어진다 */
  swallow() { this.fl.st = 'done'; this.foes.length = this.areas.length = this.pending.length = 0; this.emit('fall', {}); },
  endTrial(ok) { const g = this.g, T = g.tower, h = g.hero, f = this.fl; if (f.st !== 'go') return; if (f.trial === 'realm') return this.endRealm(ok); if (f.trial === 'pro') { if (ok && f.kind === 'slay') { Object.assign(f, { kind: 'hold', need: HOLD, t: 0, got: 0 }); this.emit('phase', {}); this.scene('p4'); return; } return this.swallow(); } f.st = 'done'; this.boss = null; this.openDoor(); const e = { ok, t: f.trial, i: f.i, ms: 0, relic: null, x: this.door.x, z: this.door.z }; if (ok) { h.hp = h.maxHp; h.mp = h.maxMp; if (f.trial === 'exam') { T.rank = Math.max(T.rank, f.i); g.free.hero = (g.free.hero || 0) + 1; h.stones += 10; T.ms += e.ms = 4 + f.i * 2; } else { riftDay(g, today()).n++; T.ms += e.ms = (5 + f.band) * (f.mut === 'rage' ? 2 : 1); e.relic = findRelic(g); const W = twinOf(g, today()); if (f.twin && W && !W.h) { W.h = 1; this.twin(); } T.trod[f.from] = (T.trod[f.from] || 0) + 60; } g.fit(); } this.emit('trial', e); if (ok) this.scene(f.trial === 'exam' ? 'y' + f.i : 'rifted'); },
  /** 다음으로 가는 문을 열고 남은 것을 쓸어 낸다 */
  openDoor() { if (!this.door) this.door = { x: 0, z: -9 }; this.door.on = true; if (hyp(this.door.x - this.P.x, this.door.z - this.P.z) < 3.2 && !this.maze) this.door.z = this.P.z > 0 ? this.P.z - 7 : this.P.z + 7; for (const o of this.foes) if (o.st !== 'dead' && (!o.boss || this.fl.trial)) this.pending.push({ t: 0.1 + this.g.rng() * 0.7, f: () => { if (o.st !== 'dead') { o.boss = false; this.kill(o, this.P.x, this.P.z, 8); } } }); },
  /** 처음 온 곳이면 이야기를 들려준다 */
  scene(k) { const T = this.g.tower; if (!SCENES[k] || T.seen[k]) return; T.seen[k] = 1; this.emit('say', { lines: SCENES[k] }); },
  /** 화면 밖에서 하나 불러낸다 */
  summon(type, o = {}) { const P = this.P, r = this.g.rng, R = this.z.R - 3; for (let k = 0; k < 8; k++) { const a = r() * TAU, d = 11 + r() * 8, x = P.x + Math.sin(a) * d, z = P.z + Math.cos(a) * d; if (hyp(x, z) < R || k === 7) return this.spawn(type, x, z, { aggro: true, ...o }); } },
  stepFloor(dt) {
    const f = this.fl, P = this.P, r = this.g.rng; if (P.dead) return; f.t += dt; const live = this.foes.reduce((n, x) => n + (x.st !== 'dead'), 0), cap = Math.min(this.max - 20, 30 + f.band * 2);
    if (f.st === 'go') {
      if (f.limit && f.t > f.limit) return this.endTrial(false);
      if (f.prowl) this.stepProwl();
      if (f.kind === 'guard') { this.stepGuard(dt, live, cap); return; } if (f.kind === 'slay' || f.kind === 'link') { if (f.got >= f.need && !this.boss?.prowl) return this.clearFloor(); if (live < cap && (f.kind === 'link' || live + f.got < f.need + 6) && (f.wave -= dt) <= 0) { f.wave = 0.16; const s = f.hist && r() < 0.4 && this.rival(); this.summon(s ? 'd_' + s : this.kind(), { elite: r() < (this.mut === 'swarm' ? 0.25 : 0.05) }); if (s && !f.told) { f.told = 1; this.emit('grudge', { s }); } } }
      else if (f.kind === 'hold') { f.got = Math.min(f.need, f.t); if (f.got >= f.need) return this.clearFloor(); if (live < cap + 8 && (f.wave -= dt) <= 0) { f.wave = 0.22; this.summon(this.kind(), { elite: r() < (this.mut === 'swarm' ? 0.2 : 0.04) }); } }
      else if (f.kind === 'maze') { for (const s of this.stones) if (!s.on) { if (hyp(P.x - s.x, P.z - s.z) < 2.4) { if ((s.t += dt) > 0.9) { s.on = true; f.got++; this.emit('seal', { x: s.x, z: s.z, n: f.got }); this.area({ x: s.x, z: s.z, r: 6, mul: 2, kb: 12, up: 5, e: 'yin' }); if (f.got >= 3) { this.door.on = true; this.emit('opened', { x: this.door.x, z: this.door.z }); } } } else s.t = Math.max(0, s.t - dt); } if (this.door.on && hyp(P.x - this.door.x, P.z - this.door.z) < 2.2) this.clearFloor(); } }
    const e = this.g.tower.echo; if (f.st === 'go' && e.m > 0) { e.m = Math.max(0, e.m - dt * 0.35); this.echo = 1.2; } else this.echo = 1; },
  /** 탑과 강호 어디서 베었는지 센다. 한쪽에서 쌓은 기운은 다른 쪽에서 쓴다 */
  resonate(f) { const g = this.g; if (this.fl?.trial === 'pro') { if (this.fl.kind === 'slay' && this.fl.st === 'go') this.fl.got++; return; } if (!unlocked(g)) return; const d = daily(g), T = g.tower, w = f.elite || f.boss ? 3 : 1; T.since++; if (this.mut === 'thirst') g.hero.mp = Math.min(g.hero.maxMp, g.hero.mp + g.hero.maxMp * 0.03); if (this.fl) { d.t++; T.echo.h = Math.min(100, T.echo.h + 0.4 * w); if (this.fl.st === 'go' && this.fl.kind === 'slay') this.fl.got++; if (f.d.sect) g.grudge[f.d.sect] = Math.max(0, (g.grudge[f.d.sect] || 0) - 1); } else { d.g++; T.trod[this.id] = (T.trod[this.id] || 0) + 1; this.pace('m'); const W = twinOf(g, today()); if (W && W.z === this.id && W.m < TWIN && ++W.m === TWIN) this.twin(); T.echo.m = Math.min(100, T.echo.m + 0.4 * w); if (T.echo.h > 0) T.echo.h = Math.max(0, T.echo.h - 0.25); } },
  /** 쌍문의 한쪽을 막았다. 양쪽을 다 막으면 보상 */
  twin() { const pay = twinPay(this.g); this.emit('twin', { pay }); if (pay) this.scene('twin'); },
  /** 외길을 걷는 중이면 한 걸음 */
  pace(side) { const r = walk(this.g, side, today()); if (r) { this.g.fit(); this.emit('oath', { ok: true, ...r }); } },
  /** 수문장과 층주를 꺾었다: 처음이면 제자로 들어온다 */
  guardDown(f) { if (f.prowl) return this.prowlDown(f); if (this.fl.trial) { this.slow = 1.2; this.emit('bossdown', { type: f.type, x: f.x, z: f.z }); return this.endTrial(true); } const g = this.g, T = g.tower; this.boss = null; this.slow = 1.2; for (let i = 0; i < (this.fl.kind === 'lord' ? 3 : 1); i++) this.drop(f, makeItem(this.lv + 2, g.rng, { min: i ? 2 : 3, luck: 0.12, like: g.weapon })); this.toss(f, 'gem', { gem: randGem(g.rng, this.lv + 10) }); this.toss(f, 'stone', { n: 3 }); this.emit('bossdown', { type: f.type, x: f.x, z: f.z }); if (this.fl.n !== TOP && !T.men.includes(f.type)) { T.men.push(f.type); const s = f.type; if (T.squad.length < seats(g)) T.squad.push(s); this.emit('disciple', { type: s, x: f.x, z: f.z }); } this.clearFloor(); },
  clearFloor() { if (this.fl.trial) return this.endTrial(true);
    const g = this.g, T = g.tower, h = g.hero, f = this.fl, n = f.n, first = n > T.top; f.st = 'done'; this.openDoor(); this.pace('h');
    const k = f.kind === 'lord' ? 5 : f.kind === 'gate' ? 3 : 1, ms = first ? (2 + f.band) * k : 1 + (f.band >> 1), xp = Math.round((2 + f.lv * 1.2) * (first ? 26 : 10) * (k > 1 ? 2 : 1)), gold = Math.round((200 + f.lv * 45) * (first ? 1 : 0.4) * k); T.ms += ms; h.gold += gold; h.hp = h.maxHp; h.mp = h.maxMp; if (first) { T.top = n; if (k > 1) { h.stones += k; h.potions += 1; } } daily(g).f++; const up = h.gain(xp); let art = null, exam = 0; const was = rankOf(first ? n - 1 : n); if (first && GIFT[n] && !h.skills[GIFT[n]]) h.learn(art = GIFT[n]); if (first && rankOf(n) > was) exam = examFor(g); if (n === TOP) T.wins++;
    g.fit(); this.emit('cleared', { n, kind: f.kind, first, ms, gold, xp, art, exam, x: this.door.x, z: this.door.z }); if (up) this.emit('level', { up }); this.scene('c' + n); },
  // ── 미궁 안에서 걷기
  boundMaze(o) { const m = this.maze, r = 0.5; for (let k = 0; k < 2; k++) { const i = tile(o.x), j = tile(o.z); if (m.w[m.at(i, j)]) { const c = [[o.x - EDGE[i], -1, 0], [EDGE[i + 1] - o.x, 1, 0], [o.z - EDGE[j], 0, -1], [EDGE[j + 1] - o.z, 0, 1]].filter(([, a, b]) => i + a >= 0 && j + b >= 0 && i + a < N && j + b < N && !m.w[m.at(i + a, j + b)]).sort((a, b) => a[0] - b[0])[0]; if (!c) { o.x = MID[clamp(i | 1, 1, N - 2)]; o.z = MID[clamp(j | 1, 1, N - 2)]; } else { o.x += c[1] * (c[0] + r); o.z += c[2] * (c[0] + r); } continue; }
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const x = i + a, z = j + b; if (x < 0 || z < 0 || x >= N || z >= N || !m.w[m.at(x, z)]) continue; const nx = clamp(o.x, EDGE[x], EDGE[x + 1]), nz = clamp(o.z, EDGE[z], EDGE[z + 1]), dx = o.x - nx, dz = o.z - nz, q = dx * dx + dz * dz; if (q < r * r && q > 1e-9) { const s = r / Math.sqrt(q); o.x = nx + dx * s; o.z = nz + dz * s; } } } },
  /** o 에서 t 로 가는 첫걸음의 방향 [x, z] */
  steer(o, t) { const m = this.maze, i = tile(o.x), j = tile(o.z), a = tile(t.x), b = tile(t.z); let x = t.x, z = t.z; if (m && (i !== a || j !== b) && !m.w[m.at(a, b)]) { const d = flow(m, a, b); let v = d[m.at(i, j)], bi = i, bj = j; for (const [p, q] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) if (p >= 0 && q >= 0 && p < N && q < N && !m.w[m.at(p, q)] && d[m.at(p, q)] < v) { v = d[m.at(p, q)]; bi = p; bj = q; } if (bi !== i || bj !== j) { const w = ROOM / 2 - 0.8; x = bi !== i ? MID[bi] : clamp(o.x, MID[bi] - w, MID[bi] + w); z = bj !== j ? MID[bj] : clamp(o.z, MID[bj] - w, MID[bj] + w); if (bi !== i && Math.abs(o.x - EDGE[bi > i ? bi : bi + 1]) > 3) z = z * 0.5 + MID[bj] * 0.5; } } const dx = x - o.x, dz = z - o.z, l = hyp(dx, dz) || 1; return [dx / l, dz / l]; },
  /** 탑 안에서 자동으로 할 일: 갈 곳을 돌려준다 */
  goal() { const f = this.fl, P = this.P; if (!f) return null; if (f.st === 'done') return this.door; if (f.kind !== 'maze') return null; if (this.door.on) return this.door; const d = (s) => { const m = this.maze; return flow(m, tile(s.x), tile(s.z))[m.at(tile(P.x), tile(P.z))]; }; return this.stones.filter((s) => !s.on).sort((a, b) => d(a) - d(b))[0]; } };
export { TS as TOWER_SKILLS, BANDS, skCd, breakOath };
