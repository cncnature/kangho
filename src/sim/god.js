// 신급: 99단은 사람의 끝이다. 탑 100층에서 베낀 나를 꺾으면 승천해 100단이 되고, 그 뒤로는 오른 층만큼 단이 열린다. 500단 전신부터 신들과 같은 자리에서 싸운다.
import { SKILLS, REALMS, MAXLV } from './data.js'; import { SECTS } from './sects.js'; import { PEAK, peak, floorLv } from './heaven.js'; import { TIERS } from './other.js';
export const GODLV = 100, WAR = 501, HUMAN = REALMS.findIndex(([l]) => l >= GODLV) - 1; // 승천하는 단, 신과의 전쟁이 시작되는 층, 사람의 마지막 경지
/** 지금 오를 수 있는 가장 높은 단 */
export const capOf = (T) => (peak(T) >= GODLV ? Math.min(MAXLV, peak(T)) : GODLV - 1);
/** 단이 문턱에 걸렸을 때 할 일. 걸리지 않았으면 null */
export function capNote(g) { const h = g.hero, p = peak(g.tower); if (h.lv < h.top || h.lv >= MAXLV) return null; const f = Math.max(GODLV, p + 1); return { f, lv: h.lv, up: Math.max(GODLV, h.lv + 1), left: f - p }; }
// ── 신급 무공. 경지마다 하나씩 저절로 깨친다
const ART = {
  gd_step: [100, { n: '구름을 딛는 발', e: 'blade', c: 0xbfe8ff, mp: 18, cd: 6, mul: 5, clip: 'sliceH', d: '구름 한 장을 밟고 나아가며 지나온 길을 모두 벤다.', acts: [{ a: 'dash', len: 9, r: 2.2, k: 0.6 }, { a: 'nova', r: 6, k: 0.45, kb: 7, up: 4, d: 0.3 }] }],
  gd_voice: [200, { n: '첫 말씀', e: 'fist', c: 0xffe08a, mp: 30, cd: 11, mul: 8, clip: 'raise', d: '한마디가 물결이 되어 세 번 퍼져 나간다.', acts: [{ a: 'nova', r: 6, k: 0.36, n: 3, gap: 0.28, grow: 2.2, f: 'ring', kb: 8, up: 5 }] }],
  gd_rain: [300, { n: '별 아홉 떨구기', e: 'fire', c: 0xffa04a, mp: 40, cd: 15, mul: 11, clip: 'slam', d: '별 여덟이 둘레를 막고 아홉째 별이 한가운데 떨어진다.', acts: [{ a: 'pillars', n: 8, ring: 6, r: 3, k: 0.28, d: 0.2 }, { a: 'meteor', r: 8, k: 0.8, d: 0.9 }] }],
  gd_hand: [400, { n: '하늘을 덮는 손', e: 'fist', c: 0xffd060, mp: 42, cd: 16, mul: 13, clip: 'slam', d: '하늘에서 손바닥 열둘이 비처럼 내려온다.', acts: [{ a: 'palms', n: 12, r: 11, k: 0.16, gap: 0.1 }, { a: 'nova', at: 'target', r: 9, k: 0.4, kb: 12, up: 8, d: 1.7 }] }],
  gd_war: [500, { n: '신을 부르는 북소리', e: 'yin', c: 0xc08aff, mp: 46, cd: 18, mul: 15, clip: 'raise', d: '북을 한 번 울리면 하늘이 열리고 벼락 스물이 신들의 이름을 부른다.', acts: [{ a: 'storm', n: 20, r: 13, k: 0.14, gap: 0.08 }, { a: 'nova', r: 10, k: 0.4, kb: 10, up: 6, d: 1.8 }] }],
  gd_chain: [600, { n: '신벌을 되돌려 줌', e: 'blade', c: 0x8ad0ff, mp: 34, cd: 10, mul: 7, clip: 'stab', d: '내려온 천벌을 붙잡아 적 열넷에게 차례로 건넨다.', acts: [{ a: 'chain', n: 14, k: 0.6 }, { a: 'beam', w: 2, len: 20, k: 0.6, d: 0.4 }] }],
  gd_wheel: [700, { n: '하루를 돌리는 바퀴', e: 'fire', c: 0xffc87a, mp: 44, cd: 20, mul: 14, clip: 'spin', d: '해와 달이 몸 둘레를 돌며 다가오는 것을 태운다.', acts: [{ a: 'orbit', r: 6, k: 0.12, life: 6, tick: 0.35 }, { a: 'nova', r: 8, k: 0.5, kb: 8, up: 5 }] }],
  gd_well: [800, { n: '빈 하늘', e: 'yin', c: 0x9a8aff, mp: 48, cd: 21, mul: 17, clip: 'raise', d: '하늘 한 조각을 비워 모두 빨아들이고, 다시 채우며 터뜨린다.', acts: [{ a: 'field', at: 'target', r: 11, k: 0.06, life: 1.6, tick: 0.2, pull: 15, f: 'tornado' }, { a: 'nova', at: 'target', r: 10, k: 0.9, kb: 14, up: 9, d: 1.7 }] }],
  gd_sword: [900, { n: '이름 없는 신검', e: 'blade', c: 0xe8f4ff, mp: 54, cd: 24, mul: 20, clip: 'slam', d: '산보다 큰 칼을 내리꽂고 열두 그림자가 뒤따라 벤다.', acts: [{ a: 'bigsword', r: 10, k: 0.75, d: 0.6 }, { a: 'shades', n: 12, r: 3, k: 0.12, d: 1.1 }] }],
  gd_first: [999, { n: '맨 처음의 밥그릇', e: 'fist', c: 0xfff0b8, mp: 60, cd: 30, mul: 30, clip: 'raise', d: '세상이 담겨 있던 그릇을 엎는다. 용 다섯과 온 하늘이 쏟아진다.', acts: [{ a: 'dragons', n: 5, r: 5, k: 0.2, gap: 0.16 }, { a: 'nova', r: 14, k: 0.6, kb: 14, up: 9, d: 1.6 }, { a: 'heal', k: 0.2 }] }] };
export const GODARTS = Object.entries(ART).map(([id, [lv]]) => [lv, id]); for (const k in ART) SKILLS[k] = { ...ART[k][1], sect: 'god' };
/** 무공이 나온 곳. 문파가 아닌 탑과 신급의 무공도 있다 */
export const schoolOf = (s) => SECTS[s.sect]?.n ?? (s.sect === 'god' ? '신급' : s.sect ? '탑' : '강호');
export const artLv = (id) => ART[id]?.[0];
/** 단에 맞는 신급 무공을 깨친다. 새로 깨친 것의 목록 */
export function awaken(h) { const o = []; for (const [lv, id] of GODARTS) if (h.lv >= lv && !h.skills[id]) { h.learn(id); h.skills[id] = 3; o.push(id); } return o; }
/** 100층의 나를 꺾었다: 모자란 단을 채우고 사람의 몸을 벗는다 */
export function ascend(g) { const h = g.hero, T = g.tower; T.god = 1; h.cap = capOf(T); if (h.lv >= GODLV) return 0; const up = GODLV - h.lv; h.lv = GODLV; h.xp = 0; awaken(h); h.calc(); h.hp = h.maxHp; h.mp = h.maxMp; return up; }
/** 신급이 없던 때의 저장: 이미 오른 층만큼 단을 돌려준다 */
export function repay(g) { const h = g.hero, T = g.tower; h.cap = capOf(T); if (T.god || peak(T) < GODLV) return 0; T.god = 1; const was = h.lv; h.lv = Math.max(h.lv, GODLV, h.cap); h.xp = 0; awaken(h); return h.lv - was; }
// ── 신위: 신들의 층에서는 경지가 모자란 만큼 눌린다
export const needLv = (n) => (n < WAR ? 0 : REALMS.findLast(([l]) => l < n)[0]);
/** 신살 무기는 모자란 신위를 꿰뚫는다 */
const cutOf = (h) => { const t = h.gear?.weapon?.god?.[1]; return t === undefined ? 0 : TIERS[t].cut; };
/** 모자란 경지의 수 */
export function short(h, n) { if (n < WAR) return 0; const need = needLv(n); return Math.max(0, REALMS.filter(([l]) => l > h.lv && l <= need).length - cutOf(h)); }
export const press = (s) => [1 - 0.15 * Math.min(4, s), 1 + 0.15 * Math.min(4, s)];
/** 꺾은 신의 수와 모든 신의 수 */
export const godsDown = (n) => { let c = 0; for (let i = WAR; i <= Math.min(n, PEAK); i++) if (i > 990 || i % 5 === 0) c++; return c; };
export { floorLv };
