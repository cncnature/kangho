// 마우스 조작: 땅을 누르면 걷고, 적을 누르면 다가가 공격하고, 사람이나 기연을 누르면 다가가 말을 건다.
import { npcsOf } from './data.js';
const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export class Mouse {
  constructor() { this.clear(); }
  clear() { this.to = this.foe = this.goal = null; this.stuck = 0; this.hunt = false; }
  get active() { return !!(this.to || this.foe || this.goal); }
  pick(w, p, r = 1.6) { let b = null, bd = 1e9; for (const f of w.foes) { if (f.st === 'dead') continue; const d = dist(f, p) - f.rad; if (d < r && d < bd) { bd = d; b = f; } } return b; }
  /** 말을 걸거나 열 수 있는 것 */
  spot(w, p, r) { const l = [...(w.z.safe ? Object.entries(npcsOf(w.z)).map(([id, n]) => ({ t: 'npc', id, x: n.x, z: n.z })) : []), ...w.fates.filter((f) => !f.open).map((f) => ({ t: 'fate', f, x: f.x, z: f.z })), { t: 'portal', ...w.portal }, ...w.doors()]; return l.filter((s) => dist(s, p) < r).sort((a, b) => dist(a, p) - dist(b, p))[0] ?? null; }
  /** 누른 순간. p = 땅 위의 점 */
  press(w, p) {
    this.clear(); if ((this.foe = this.pick(w, p))) { this.hunt = true; return 'foe'; }
    this.goal = this.spot(w, p, 1.7); if (this.goal) return 'goal'; this.to = { x: p.x, z: p.z }; return 'move'; }
  /** 누르고 있는 동안 가리키는 곳을 따라간다 */
  drag(w, p) { if (this.goal) return; if (this.foe && this.foe.st !== 'dead') return; const f = this.pick(w, p, this.hunt ? 5 : 1.2); if (f) { this.hunt = true; this.foe = f; this.to = null; } else { this.foe = null; this.to = { x: p.x, z: p.z }; } }
  input(w, dt) {
    const P = w.P, I = { mx: 0, mz: 0 }; if (this.foe && (this.foe.st === 'dead' || !w.foes.includes(this.foe))) this.foe = null; const t = this.foe || this.goal || this.to; if (!t) return I; const d = dist(t, P);
    if (this.foe) { if (d - this.foe.rad < w.g.hero.reach + 0.6) { I.atk = true; this.stuck = 0; return I; } } else if (this.goal) { const n = w.near(); if (n && n.t === this.goal.t && n.id === this.goal.id && n.f === this.goal.f) { I.use = n; this.clear(); return I; } } else if (d < 0.35) { this.clear(); return I; }
    [I.mx, I.mz] = w.maze ? w.steer(P, t) : [(t.x - P.x) / d, (t.z - P.z) / d]; if (!this.foe && d < 1) { I.mx *= Math.max(0.35, d); I.mz *= Math.max(0.35, d); }
    // 나무나 집에 막혀 제자리걸음이면 그만둔다
    const o = this.last ?? P; const walking = P.st === 'run' || P.st === 'idle'; if (walking && Math.hypot(P.x - o.x, P.z - o.z) < dt * 0.8) { if ((this.stuck += dt) > 0.7) this.clear(); } else this.stuck = 0; this.last = { x: P.x, z: P.z }; return I; }
}
