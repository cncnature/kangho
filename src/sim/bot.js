// 자동 조작: 사람처럼 가까운 적에게 붙어 베고, 무공과 그릇을 되는 대로 쓰고, 할 일을 따라간다. 시험과 자동 사냥에 함께 쓴다.
import { World, Game } from './world.js';
import { NPCS, ELIXIRS, SKILLS } from './data.js'; import { best } from './pick.js'; import { forge, upRate } from './forge.js';
const hyp = Math.hypot;
export function botInput(w, o = {}) {
  const P = w.P, g = w.g, h = g.hero, A = o.set || g.auto, I = { mx: 0, mz: 0 }; const go = (x, z, stop = 0) => { const dx = x - P.x, dz = z - P.z, d = hyp(dx, dz); if (d > stop) { I.mx = dx / d; I.mz = dz / d; } return d; };
  const danger = w.areas.find((a) => a.team === 'f' && a.delay > 0 && a.delay < 0.45 && w.inside(a, P.x, P.z, 0.5)); if (danger && P.dcd <= 0 && (o.skill ?? 0.7) > g.rng()) { I.dash = true; const a = Math.atan2(P.x - danger.x, P.z - danger.z) + (danger.shape === 'circle' ? 0 : 1.5); I.mx = Math.sin(a); I.mz = Math.cos(a); return I; }
  if (w.fl) return climb(w, I, A); const q = g.q, here = A.story && q.zone === w.id; let n = 0, b = null, bd = 60; for (const f of w.foes) if (f.st !== 'dead') { const l = hyp(f.x - P.x, f.z - P.z); if (l < 8) n++; const d = l - (f.boss ? 6 : 0) - (here && w.ward && f.tg === w.ward ? 5 : 0); if (d < bd) { bd = d; b = f; } } if (h.hp < h.maxHp * A.potion) I.potion = true;
  const near = (l) => l.reduce((m, x) => (!m || hyp(x.x - P.x, x.z - P.z) < hyp(m.x - P.x, m.z - P.z) ? x : m), null);
  if (here) {
    if (q.t === 'fate' && bd > 5) { const f = near(w.fates.filter((x) => !x.open)); if (f) { if (go(f.x, f.z, 1.5) < 2.4) I.use = true; return I; } }
    if (q.t === 'gather' && n < 9) { const i = near(w.items); if (i) { go(i.x, i.z); if (n) I.atk = false; return fight(w, I, n, null, A); } }
    if ((q.t === 'hunt' || q.t === 'flags') && w.marks.length) { const m = near(w.marks); if (hyp(m.x - P.x, m.z - P.z) > 9 && bd > 3) { go(m.x, m.z); return fight(w, I, n, b, A); } if (hyp(m.x - P.x, m.z - P.z) <= 9) b = m; }
    if (w.ward) { const d = hyp(w.ward.x - P.x, w.ward.z - P.z); if (d > 11 || (!b || bd > 14)) { if (d > 3) go(w.ward.x, w.ward.z); return fight(w, I, n, null, A); } } }
  // 사냥터의 기연은 그냥 지나치지 않는다. 두목이나 지킬 사람이 없을 때 먼저 찾아간다
  if (!w.boss && !w.ward && bd > 4) { const f = near(w.fates.filter((x) => !x.open)); if (f) { if (go(f.x, f.z, 1.5) < 2.4) I.use = true; return fight(w, I, n, null, A); } }
  if (b) { const d = go(b.x, b.z, h.reach * 0.7); if (d < h.reach + 1.2) I.atk = true; } return fight(w, I, n, b, A); }
/** 탑: 문이 있으면 문으로, 봉인석이 남았으면 봉인석으로, 아니면 가까운 적에게 */
function climb(w, I, A) { const P = w.P, h = w.g.hero, t = w.goal(); let n = 0, b = null, bd = 60; for (const f of w.foes) if (f.st !== 'dead') { const d = hyp(f.x - P.x, f.z - P.z); if (d < 8) n++; if (d - (f.boss ? 3 : 0) < bd) { bd = d - (f.boss ? 3 : 0); b = f; } } if (h.hp < h.maxHp * A.potion) I.potion = true; const walk = (o) => { [I.mx, I.mz] = w.steer(P, o); };
  if (t && (bd > 3.4 || w.fl.st === 'done')) { const d = hyp(t.x - P.x, t.z - P.z); if (d > 1.2) walk(t); if (w.fl.st === 'done') { if (d < 2.2 && !w.drops.length) I.use = true; return I; } return fight(w, I, n > 3 ? n : 0, b, A); }
  if (b) { const d = hyp(b.x - P.x, b.z - P.z); if (d > h.reach * 0.7) walk(b); if (d < h.reach + 1.2) I.atk = true; } else if (P.x * P.x + P.z * P.z > 100 && !w.maze) walk({ x: 0, z: 0 }); return fight(w, I, n, b, A); }
function fight(w, I, n, b, A) { const P = w.P, g = w.g, h = g.hero; if (n > 2 || (b && (b.boss || b.named) && hyp(b.x - P.x, b.z - P.z) < 9)) { const cur = (id) => (id && h.skills[id] && !A.off.includes(id) && !(P.cd[id] > 0)); const ok = (i) => cur(h.slots[i]) && h.mp > Math.max(SKILLS[h.slots[i]].mp, 52 - i), old = (i) => P.used?.[h.slots[i]] || 0; for (let i = h.slots.length - 1; i >= 0; i--) if (ok(i)) { if (I.skill === undefined) I.skill = i; if (!((P.turn || 0) % 2)) break; /* 한 번 걸러 한 번은 가장 오래 쉰 무공을 써서 익힌 것을 모두 부린다 */ if (old(i) < old(I.skill)) I.skill = i; } if (A.pour && g.bowl.full) I.pour = true; if (A.burst && P.gauge >= 100) I.burst = true; } return I; }
/** 마을에서 하는 살림: 강화와 약 */
export function chores(g) { const h = g.hero; for (const s in h.gear) for (let i = 0; i < 20 && h.gear[s].up < 8 && upRate(h.gear[s]) >= 0.8; i++) if (!forge(h, h.gear[s], g.rng)) break; while (h.potions < 8 && h.gold > 400) { h.gold -= 12; h.potions++; } }
export function playThrough(seed, { sect = 'gaebang', man = false, dt = 1 / 20, limit = 60 * 60 * 6, start = 0, stop = 999 } = {}) {
  const g = new Game(seed, sect, man), log = []; let w = new World(g, 'town'), t = 0, deaths = 0, bad = 0, t0 = 0, peak = 0, fails = 0; const choose = (of) => { if (of) { const o = of[best(g.hero, of)]; if (o.kind === 'pill') g.hero.drink(ELIXIRS.find((e) => e.id === o.id), g.rng); else w.take(o); } };
  while (t < limit && !g.done && g.quest < stop) { const q = g.q;
    if (q.t === 'talk') { if (w.id !== 'town') w = new World(g, 'town'); const n = NPCS[q.npc]; w.P.x = n.x; w.P.z = n.z + 2; chores(g); g.complete([]); w.muster(); t += 25; continue; }
    if (w.id !== q.zone) { w = new World(g, q.zone); t += 8; } w.syncQuest(); if (g.q !== q) continue; if (q.t === 'boss' && !w.boss) w.callBoss();
    const I = botInput(w); if (I.use) { const n = w.near(); if (n?.t === 'fate') choose(w.openFate(n.f)); } w.step(dt, I); t += dt; peak = Math.max(peak, w.foes.length); if (!isFinite(w.P.x + g.hero.hp + g.hero.gold) || w.foes.some((f) => !isFinite(f.x + f.hp))) bad++;
    for (const e of w.ev) if (e.k === 'fail') fails++; if (w.P.dead) { deaths++; w.revive(); t += 10; } w.ev.length = 0; if (g.q !== q) { log.push([q.t, q.zone, Math.round(t - t0) + 's', 'lv' + g.hero.lv, 'k' + g.hero.kills, 'd' + deaths].join(' ')); t0 = t; if (q.t === 'boss') w.take(g.hero.offer('book', g.rng, w.lv)[0]); } }
  return { done: g.done, t: Math.round(t), deaths, fails, bad, peak, lv: g.hero.lv, gold: g.hero.gold, stones: g.hero.stones, recipes: g.hero.recipes, best: w.best, quest: g.quest, log }; }
