// 이계상점: 현세의 돈으로 사는 신살 장비. 세 등급, 무기는 모든 종류. 신들의 층(501층부터)에서 힘을 낸다
import { WEAPONS } from './data.js'; import { makeItem } from './hero.js';
/** 등급: 이름, 여는 층, 값(만 원), 단 보탬, 세기, 신에게 주는 피해, 신에게 받는 피해 줄임, 무기가 꿰뚫는 신위의 경지 */
export const TIERS = [
  { n: '균열', gate: 0, c: 30000, lv: 4, k: 1.15, slay: 12, ward: 4, cut: 1, d: '갈라진 하늘 조각으로 벼렸다' },
  { n: '신살', gate: 100, c: 300000, lv: 12, k: 1.4, slay: 25, ward: 7, cut: 2, d: '신의 피가 묻어도 녹슬지 않는다' },
  { n: '창세', gate: 500, c: 3000000, lv: 25, k: 1.75, slay: 45, ward: 11, cut: 4, d: '세상보다 먼저 있던 쇠' } ];
const W = { stick: '하늘을 두드린 막대', staff: '별기둥', jian: '새벽을 가른 검', dao: '해를 벤 칼', spear: '번개를 꿴 창', great: '산을 눕힌 대검', fan: '태풍의 부채', scythe: '달을 거둔 낫', gauntlet: '운명을 부순 권갑', dagger: '이름을 지우는 비수', flute: '잠든 신을 깨운 피리', whisk: '은하를 쓴 불진', axe: '하늘문을 찍은 도끼', darts: '별똥별 바늘', demon: '신을 삼킨 마검' };
const G = { helm: [['천둥을 막은 투구', { hp: 14, crit: 6 }], ['신탁을 거절한 관', { mpr: 24, area: 9 }], ['잠들지 않는 눈', { crit: 11, haste: 6 }]], armor: [['용암을 건넌 갑옷', { hp: 22 }], ['천벌을 되비추는 옷', { hp: 12, leech: 3 }], ['바람조차 못 스치는 도포', { haste: 9, move: 6 }]], boots: [['무지개를 밟은 신', { move: 8, haste: 6 }], ['저승 강을 걸은 장화', { hp: 14, leech: 2 }], ['하루를 앞지른 신', { haste: 12 }]],
  neck: [['거인의 심장 목걸이', { hp: 20 }], ['꺼지지 않는 별 목걸이', { mpr: 30, area: 8 }], ['신의 이름을 묶은 사슬', { crit: 9, leech: 2 }]], ring: [['맹세를 끊은 반지', { crit: 12 }], ['불사조의 재 반지', { leech: 4 }], ['시간을 감은 반지', { haste: 12, mpr: 12 }]] };
const wAff = { blade: { crit: 10, haste: 6 }, fist: { haste: 12, leech: 2 }, fire: { area: 12, crit: 6 }, venom: { leech: 3, crit: 8 }, yin: { area: 10, mpr: 20 } };
export const GOODS = [...Object.keys(W).filter((k) => WEAPONS[k]).map((k) => ({ id: 'w_' + k, slot: 'weapon', type: k, n: W[k], aff: wAff[WEAPONS[k].e] })), ...Object.entries(G).flatMap(([slot, l]) => l.map(([n, aff], i) => ({ id: slot + i, slot, n, aff })))];
const lvOf = (g, t) => g.hero.lv + TIERS[t].lv, best = (g) => Math.max(g.tower.top || 0, g.tower.best || 0);
export const tierOpen = (g, t) => best(g) >= TIERS[t].gate;
/** 값은 단이 오를수록 비싸진다. 무기가 가장 비싸다 */
export const costOf = (g, id, t) => Math.round(TIERS[t].c * (GOODS.find((o) => o.id === id).slot === 'weapon' ? 1.6 : 1) * (1 + g.hero.lv / 60));
export function forgeOf(g, id, t) { const o = GOODS.find((x) => x.id === id), T = TIERS[t], it = makeItem(lvOf(g, t), () => 0, { slot: o.slot, type: o.type, min: 5 }); it.name = o.n; it.god = [id, t]; it.sock = o.slot === 'weapon' || o.slot === 'armor' ? 3 : 2; for (const k of ['atk', 'hp', 'def', 'mp']) if (it[k]) it[k] = +(it[k] * T.k).toFixed(1); it.aff = Object.fromEntries(Object.entries(o.aff).map(([k, v]) => [k, Math.round(v * (1 + t * 0.35))])); it.aff[o.slot === 'weapon' || o.slot === 'ring' || o.slot === 'neck' ? 'slay' : 'ward'] = o.slot === 'weapon' ? T.slay : o.slot === 'ring' || o.slot === 'neck' ? Math.round(T.slay / 2) : T.ward; return it; }
/** 산다. on 이면 바로 입고 입던 것은 가방으로 */
export function buyOther(g, id, t, on, full = 60) { const h = g.hero, c = costOf(g, id, t); if (!tierOpen(g, t) || g.tower.won < c || h.bag.length >= full) return null; const it = forgeOf(g, id, t); it.paid = c; it.lock = true; g.tower.won -= c; h.bag.push(it); if (on) h.don(it.id); return it; }
/** 다시 벼리기: 산 뒤에 단이 올랐으면 지금 단에 맞춘다. 강화, 보석, 신살 기록은 그대로 */
export const temperCost = (g, it) => Math.round(costOf(g, ...it.god) * 0.25);
export const canTemper = (g, it) => !!it?.god && it.lv < lvOf(g, it.god[1]) && g.tower.won >= temperCost(g, it);
export function temper(g, it) { if (!canTemper(g, it)) return false; g.tower.won -= temperCost(g, it); const n = forgeOf(g, ...it.god); for (const k of ['lv', 'atk', 'hp', 'def', 'mp']) if (n[k] !== undefined) it[k] = n[k]; g.fit(); return true; }
/** 신을 꺾을 때마다 입고 있던 신살 장비에 기록이 남는다. 한 번에 1%, 50까지 */
export const REC = 50;
export function record(h) { let n = 0; for (const i of Object.values(h.gear)) if (i.god && (i.rec || 0) < REC) { i.rec = (i.rec || 0) + 1; n++; } if (n) h.calc(); return n; }
