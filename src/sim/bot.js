// 자동 조작: 사람처럼 가까운 적에게 붙어 베고, 무공과 그릇을 되는 대로 쓴다. 시험과 자동 사냥에 함께 쓴다.
import { World, Game } from './world.js';
import { QUESTS, NPCS } from './data.js';
export function botInput(w, o = {}) {
  const P = w.P, g = w.g, h = g.hero, I = { mx: 0, mz: 0 }; const go = (x, z, stop = 0) => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); if (d > stop) { I.mx = dx / d; I.mz = dz / d; } return d; };
  const danger = w.areas.find((a) => a.team === 'f' && a.delay > 0 && a.delay < 0.45 && w.inside(a, P.x, P.z, 0.5)); if (danger && P.dcd <= 0 && (o.skill ?? 0.7) > g.rng()) { I.dash = true; const a = Math.atan2(P.x - danger.x, P.z - danger.z) + (danger.shape === 'circle' ? 0 : 1.5); I.mx = Math.sin(a); I.mz = Math.cos(a); return I; }
  let b = null, bd = 60; for (const f of w.foes) if (f.st !== 'dead') { const d = Math.hypot(f.x - P.x, f.z - P.z) - (f.boss ? 6 : 0); if (d < bd) { bd = d; b = f; } } const q = g.q; if (h.hp < h.maxHp * 0.35) I.potion = true;
  if (q.t === 'fate' && q.zone === w.id && bd > 5) { const f = w.fates.filter((x) => !x.open).sort((a, c) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(c.x - P.x, c.z - P.z))[0]; if (f && go(f.x, f.z, 1.5) < 2.4) I.use = true; return I; }
  if (b) { const d = go(b.x, b.z, h.reach * 0.7); if (d < h.reach + 1.2) I.atk = true; let n = 0; for (const f of w.foes) if (f.st !== 'dead' && Math.hypot(f.x - P.x, f.z - P.z) < 8) n++; if (n > 5 || b.boss && bd < 6) { for (let i = 0; i < 4; i++) { const s = h.slots[i]; if (s && !(P.cd[s] > 0) && h.mp > 40) { I.skill = i; break; } } if (g.bowl.full) I.pour = true; if (P.gauge >= 100) I.burst = true; } } return I;
}
export function playThrough(seed, { dt = 1 / 20, limit = 60 * 60 } = {}) {
  const g = new Game(seed), log = []; let w = new World(g, 'town'), t = 0, deaths = 0, bad = 0, t0 = 0, peak = 0; const choose = (of) => { if (of) { const o = of[0]; if (o.kind === 'pill') g.hero.drink({ f: { atk: 0.09 } }, g.rng); else w.take(o); } };
  while (t < limit && QUESTS[g.quest].t !== 'free') { const q = g.q;
    if (q.t === 'talk') { if (w.id !== 'town') w = new World(g, 'town'); const n = NPCS[q.npc]; w.P.x = n.x; w.P.z = n.z + 2; for (const s of ['weapon', 'armor', 'neck', 'ring']) while (g.hero.gear[s]?.up < 6 && g.hero.upgrade(s)); while (g.hero.potions < 6 && g.hero.gold > 40) { g.hero.gold -= 12; g.hero.potions++; } const e = []; g.complete(e); t += 25; continue; }
    if (w.id !== q.zone) { w = new World(g, q.zone); t += 8; } w.syncQuest(); if (g.q !== q) continue; if (q.t === 'boss' && !w.boss) w.callBoss();
    const I = botInput(w); if (I.use) { const n = w.near(); if (n?.t === 'fate') choose(w.openFate(n.f)); } w.step(dt, I); t += dt; peak = Math.max(peak, w.foes.length); if (!isFinite(w.P.x + g.hero.hp) || w.foes.some((f) => !isFinite(f.x + f.hp))) bad++;
    if (w.P.dead) { deaths++; w.revive(); t += 10; } w.ev.length = 0; if (g.q !== q) { log.push([q.n.slice(0, 12), q.zone, Math.round(t - t0) + 's', 'lv' + g.hero.lv, 'k' + g.hero.kills, 'd' + deaths]); t0 = t; } }
  return { done: QUESTS[g.quest].t === 'free', t: Math.round(t), deaths, bad, peak, lv: g.hero.lv, recipes: g.hero.recipes, log: [...log, { t: Math.round(t), deaths, peak, lv: g.hero.lv, recipes: g.hero.recipes, best: w.best }] };
}
