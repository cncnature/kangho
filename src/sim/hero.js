// 주인공의 성장: 경지, 능력치, 장비, 가방, 기연
import { REALMS, MAXLV, RARITY, WEAPONS, ARMORS, NECKS, RINGS, AFFIX, ELIXIRS, SKILLS } from './data.js';
export const xpFor = (lv) => Math.round(22 * Math.pow(lv, 1.62) + 18 * lv);
export const realmOf = (lv) => { let r = 0; REALMS.forEach(([l], i) => { if (lv >= l) r = i; }); return r; };
const pick = (a, r) => a[Math.min(a.length - 1, Math.floor(r() * a.length))];
let uid = 1;
export function makeItem(lv, r, { slot, min = 0, luck = 0, type } = {}) {
  slot ??= pick(['weapon', 'weapon', 'armor', 'armor', 'neck', 'ring'], r); const x = r() + luck; const q = Math.max(min, x > 1.18 ? 4 : x > 0.965 ? 3 : x > 0.83 ? 2 : x > 0.5 ? 1 : 0); const pw = (1 + lv * 0.42) * (1 + q * 0.17);
  const it = { id: uid++, slot, q, lv, up: 0, aff: {} };
  if (slot === 'weapon') { it.type = type ?? pick(Object.keys(WEAPONS).slice(q > 1 ? 1 : 0), r); it.name = WEAPONS[it.type].n; it.atk = +(3.6 * pw * WEAPONS[it.type].atk).toFixed(1); }
  else if (slot === 'armor') { it.name = ARMORS[Math.min(5, q + (lv > 14 ? 1 : 0))]; it.hp = Math.round(16 * pw); it.def = +(1.6 * pw).toFixed(1); }
  else if (slot === 'neck') { it.name = pick(NECKS, r); it.hp = Math.round(8 * pw); it.mp = Math.round(4 * (1 + q)); } else { it.name = pick(RINGS, r); it.atk = +(1.3 * pw).toFixed(1); }
  const ks = Object.keys(AFFIX); for (let i = 0; i < q; i++) { const k = pick(ks, r); const [, a, b] = AFFIX[k]; it.aff[k] = (it.aff[k] || 0) + Math.round(a + (b - a) * r()); } return it;
}
export const itemName = (i) => `${RARITY[i.q][0]} ${i.name}${i.up ? ' +' + i.up : ''}`;
export const itemScore = (i) => ((i.atk || 0) * 4 + (i.hp || 0) * 0.55 + (i.def || 0) * 3 + (i.mp || 0) * 0.5) * (1 + i.up * 0.1) + Object.values(i.aff).reduce((a, b) => a + b, 0) * 0.35 * (1 + i.lv * 0.1);
export const price = (i) => Math.round((6 + i.lv * 3) * (1 + i.q * 1.3)); export const upCost = (i) => Math.round((14 + i.lv * 7) * (1 + i.up * 0.75) * (1 + i.q * 0.3));
export class Hero {
  constructor() { this.lv = 1; this.xp = 0; this.gold = 0; this.gear = {}; this.bag = []; this.skills = {}; this.slots = []; this.perm = { atk: 0, hp: 0, mp: 0, haste: 0, move: 0 }; this.potions = 3; this.recipes = 0; this.kills = 0; this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; }
  aff(k) { let s = 0; for (const i of Object.values(this.gear)) s += i.aff[k] || 0; return s / 100; }
  sum(k) { let s = 0; for (const i of Object.values(this.gear)) s += (i[k] || 0) * (1 + i.up * 0.1); return s; }
  calc() { const g = 1 + this.lv * 0.1, realm = realmOf(this.lv); this.realm = realm; this.atk = (7 + this.lv * 2.3 + this.sum('atk')) * (1 + this.perm.atk + this.recipes * 0.006) * (1 + realm * 0.05); this.maxHp = Math.round((95 + this.lv * 16 + this.sum('hp')) * (1 + this.perm.hp + this.aff('hp'))); this.maxMp = Math.round((60 + this.lv * 3 + this.sum('mp')) * (1 + this.perm.mp)); this.def = this.sum('def') + this.lv * 0.6; const w = WEAPONS[this.gear.weapon?.type] ?? { spd: 1.05, reach: 2.6, e: 'fist' }; this.reach = w.reach * (1 + this.aff('area')) * (1 + realm * 0.03); this.area = 1 + this.aff('area') + realm * 0.04; this.haste = w.spd * (1 + this.aff('haste') + this.perm.haste); this.move = 6.6 * (1 + this.aff('move') + this.perm.move); this.crit = 0.08 + this.aff('crit'); this.leech = this.aff('leech') * 0.25; this.mpr = (4.5 + this.lv * 0.22) * (1 + this.aff('mpr') + this.perm.mp); this.elem = w.e; this.g = g; this.hp = Math.min(this.hp ?? 1e9, this.maxHp); this.mp = Math.min(this.mp ?? 1e9, this.maxMp); return this; }
  gain(xp) { if (this.lv >= MAXLV) return 0; this.xp += xp; let up = 0; while (this.lv < MAXLV && this.xp >= xpFor(this.lv)) { this.xp -= xpFor(this.lv); this.lv++; up++; } if (up) { this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; } return up; }
  loot(it) { const cur = this.gear[it.slot]; if (!cur || itemScore(it) > itemScore(cur) * 1.0) { this.gear[it.slot] = it; if (cur) this.stash(cur); this.calc(); return 'equip'; } this.stash(it); return 'bag'; }
  stash(it) { this.bag.push(it); if (this.bag.length > 24) { this.bag.sort((a, b) => itemScore(b) - itemScore(a)); const x = this.bag.pop(); this.gold += price(x); } }
  equip(id) { const i = this.bag.findIndex((b) => b.id === id); if (i < 0) return; const [it] = this.bag.splice(i, 1); const cur = this.gear[it.slot]; this.gear[it.slot] = it; if (cur) this.bag.push(cur); this.calc(); }
  sell(id) { const i = this.bag.findIndex((b) => b.id === id); if (i < 0) return 0; const [it] = this.bag.splice(i, 1); const p = price(it); this.gold += p; return p; }
  upgrade(slot) { const it = this.gear[slot]; if (!it || it.up >= 9) return false; const c = upCost(it); if (this.gold < c) return false; this.gold -= c; it.up++; this.calc(); return true; }
  learn(id) { if (this.skills[id]) this.skills[id] = Math.min(5, this.skills[id] + 1); else { this.skills[id] = 1; if (this.slots.length < 4) this.slots.push(id); } }
  drink(e, r) { let f = e.f; if (!f) { const x = r(); f = x < 0.12 ? { hp: -0.05 } : x < 0.4 ? { hp: 0.2 } : x < 0.7 ? { atk: 0.13 } : { atk: 0.08, hp: 0.08, mp: 0.08 }; } for (const k in f) this.perm[k] += f[k]; this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; return f; }
  offer(kind, r, lv) { if (kind === 'book') { const p = Object.keys(SKILLS).filter((k) => k !== 'palm' && (this.skills[k] || 0) < 5).sort((a, b) => (this.skills[a] ? 1 : 0) - (this.skills[b] ? 1 : 0) + (r() - 0.5) * 1.7); return p.slice(0, 3).map((id) => ({ kind, id })); } if (kind === 'pill') { const p = ELIXIRS.slice(); const o = []; while (o.length < 3) o.push({ kind, id: p.splice(Math.floor(r() * p.length), 1)[0].id }); return o; } return ['weapon', 'armor', r() < 0.5 ? 'neck' : 'ring'].map((slot) => ({ kind, item: makeItem(lv + 2, r, { slot, min: 2, luck: 0.12 }) })); }
  save() { const { lv, xp, gold, gear, bag, skills, slots, perm, potions, recipes, kills } = this; return { lv, xp, gold, gear, bag, skills, slots, perm, potions, recipes, kills }; }
  static load(d) { const h = new Hero(); Object.assign(h, d); for (const i of [...h.bag, ...Object.values(h.gear)]) uid = Math.max(uid, i.id + 1); h.hp = h.mp = undefined; h.calc(); h.hp = h.maxHp; h.mp = h.maxMp; return h; }
}
