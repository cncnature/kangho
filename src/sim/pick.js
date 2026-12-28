// 셋 가운데 하나를 고르는 자리에서 자동사냥이 무엇을 고를지 정한다. 사람은 기다리는 동안 언제든 직접 고를 수 있다
import { SKILLS, ELIXIRS } from './data.js'; import { itemScore } from './hero.js'; import { yieldOf } from './pills.js';
export const WAIT = 30;
/** 비급의 차례. 0 없는 무공, 1 없는 문파 무공, 2 문파 무공 올리기, 3 가진 무공 올리기 */
export const bookRank = (h, id) => (h.skills[id] ? (SKILLS[id].sect === h.sect ? 2 : 3) : SKILLS[id].sect === h.sect ? 1 : 0);
export const RANKN = ['없던 무공', '문파 전용 무공', '문파 무공 올리기', '가진 무공 올리기'];
/** 약의 값어치: 공격과 체력을 무겁게, 깎이는 것은 손해로 */
const V = { atk: 1.6, hp: 1, mp: 0.35, haste: 1.3, move: 0.7, crit: 1.4, def: 0.9, guard: 1.6 };
/** 이미 많이 오른 능력은 덜, 이미 깎인 능력은 더 무겁게 본다. 독한 약만 거듭 고르다 체력이 바닥나지 않게 */
const worth = (f, had = {}) => (f ? Object.entries(f).reduce((s, [k, v]) => s + v * (V[k] ?? 0.8) / Math.max(0.1, 1 + (had[k] || 0)) ** (v < 0 ? 2 : 1), 0) : 0.06);
export const gain = (h, it) => itemScore(it) - (h.gear[it.slot] ? itemScore(h.gear[it.slot]) : 0);
const score = (h, o) => (typeof o === 'string' ? worth(yieldOf(h, o)) : o.kind === 'book' ? 1000 - bookRank(h, o.id) * 100 - (h.skills[o.id] || 0) + (SKILLS[o.id].tier || 0) * 0.1 : o.kind === 'gear' ? gain(h, o.item) : worth(ELIXIRS.find((e) => e.id === o.id).f, h.perm));
/** 가장 나은 것의 자리 */
export const best = (h, offer) => offer.reduce((b, o, i) => (score(h, o) > score(h, offer[b]) ? i : b), 0);
/** 고른 까닭 한 줄 */
export const why = (h, o) => (typeof o === 'string' ? '가장 이로운 영단' : o.kind === 'book' ? RANKN[bookRank(h, o.id)] : o.kind === 'gear' ? (gain(h, o.item) > 0 ? '지금 장비보다 좋음' : '셋 중 가장 좋음') : '가장 이로운 약');
