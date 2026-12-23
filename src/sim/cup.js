// 무림대회: 네 대회를 차례로 오르며 다른 문파의 고수와 겨룬다. 그리고 원한 장부: 제자를 벤 만큼 그 문파의 고수가 찾아온다
import { SECTS, SECT_IDS } from './sects.js'; import { FOES } from './data.js'; import { REL, tie } from './homes.js'; import { prizes, addPill, PILLS } from './pills.js';
export const CUPS = [
  { n: '고을 비무', d: '장터 옆 모래판에서 여는 첫 대회', need: 6, rounds: ['준결승', '결승'], lv: -3, grade: 1, gold: 3000 }, { n: '성 대회', d: '성문을 닫고 사흘 동안 겨룬다', need: 16, rounds: ['여덟 강', '준결승', '결승'], lv: -1, grade: 2, gold: 9000 },
  { n: '중원 대회', d: '이름난 문파의 깃발이 모두 걸린다', need: 30, rounds: ['열여섯 강', '여덟 강', '준결승', '결승'], lv: 1, grade: 3, gold: 25000 }, { n: '천하제일 무림대회', d: '이긴 사람의 이름이 돌에 새겨진다', need: 48, rounds: ['서른두 강', '열여섯 강', '여덟 강', '준결승', '결승'], lv: 3, grade: 4, gold: 70000 }];
export const GRUDGE = 45;
/** 대진표: 결승에는 반드시 원수가 올라온다 */
export function bracket(sect, tier, rng) { const last = REL[sect].foe[tier % 3], l = SECT_IDS.filter((s) => s !== sect && s !== last).map((s) => [s, rng() + (tie(sect, s) === 2 ? 0.25 : 0)]).sort((a, b) => a[1] - b[1]).slice(0, CUPS[tier].rounds.length - 1).map((x) => x[0]); return [...l, last].map((s) => (rng() < 0.4 ? 'm_' : 's_') + s); }
export const canCup = (g, i) => g.hero.lv >= CUPS[i].need && (i === 0 || (g.cups[i - 1] || 0) > 0);
export const Cup = {
  startCup(tier) { this.cup = { tier, round: -1, foes: bracket(this.g.sect, tier, this.g.rng), t: 1.6, st: 'wait' }; this.lv = Math.max(4, this.g.hero.lv + CUPS[tier].lv); this.P.x = 0; this.P.z = 7; this.P.yaw = Math.PI; this.emit('cup', { st: 'start', tier }); },
  stepCup(dt) { const c = this.cup, h = this.g.hero; if (!c || c.st !== 'wait' || this.P.dead) return; if ((c.t -= dt) > 0) return; c.round++; c.st = 'fight'; const fin = c.round === c.foes.length - 1; const b = this.spawn(c.foes[c.round], 0, -9, { aggro: true, lv: c.round, hpk: fin ? 0.62 : 0.32 }); b.yaw = 0; b.cd = 2; b.born = 1; this.boss = b; this.emit('boss', { type: b.type, id: b.id, say: null, cup: CUPS[c.tier].rounds[c.round] }); h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.4); },
  /** 한 판을 이겼다 */
  cupWin(f) { const c = this.cup, g = this.g; this.boss = null; this.slow = 1.2; this.emit('bossdown', { type: f.type, x: f.x, z: f.z }); g.hero.hp = g.hero.maxHp; g.hero.mp = g.hero.maxMp; if (c.round < c.foes.length - 1) { c.st = 'wait'; c.t = 4; this.emit('cup', { st: 'round', tier: c.tier, next: CUPS[c.tier].rounds[c.round + 1], foe: c.foes[c.round + 1] }); return; } c.st = 'won'; const T = CUPS[c.tier]; g.cups[c.tier] = (g.cups[c.tier] || 0) + 1; g.hero.gold += T.gold; g.hero.stones += 4 * (c.tier + 1); this.emit('cup', { st: 'won', tier: c.tier, offer: prizes(g.sect, T.grade, c.foes.map((x) => x.slice(2)), g.rng) }); },
  /** 제자를 베면 그 문파의 원한이 쌓이고, 차면 고수가 직접 찾아온다 */
  blood(s) { const g = this.g; g.grudge[s] = (g.grudge[s] || 0) + 1; if (g.grudge[s] < GRUDGE || this.boss || this.ward || this.z.arena || (g.q.t === 'boss' && g.q.zone === this.id)) return; const P = this.P, a = g.rng() * 6.283, b = this.spawn('s_' + s, P.x + Math.sin(a) * 12, P.z + Math.cos(a) * 12, { aggro: true, hpk: 0.4 }); this.bound(b); b.cd = 1.8; b.born = 1; b.revenge = s; this.boss = b; this.emit('boss', { type: b.type, id: b.id, say: null, grudge: s }); },
  /** 원한을 갚으러 온 고수를 이겼다: 장부가 지워지고 품속의 단약을 얻는다 */
  settle(f) { const g = this.g, s = f.revenge; g.grudge[s] = 0; g.settled[s] = (g.settled[s] || 0) + 1; const l = Object.keys(PILLS).filter((k) => PILLS[k].s === s).sort((a, b) => PILLS[a].g - PILLS[b].g), id = l[0] && PILLS[l[0]].g < 4 ? l[0] : null; if (id) addPill(g.hero, id); else g.hero.stones += 8; this.emit('settle', { s, id }); } };
export const foeTitle = (t) => FOES[t].n; export const sectOf = (t) => SECTS[t.slice(2)];
