// 주인공의 성장: 경지, 능력치, 장비, 가방, 기연
import { REALMS, MAXLV, MAXSK, RARITY, WEAPONS, ARMORS, NECKS, RINGS, HELMS, BOOTS, AFFIX, ELIXIRS, SKILLS } from './data.js';
import { GODLV, HUMAN, awaken } from './god.js'; import { SECTS } from './sects.js'; import { upMul, upCost, forge, gemVal, GEMS, addGem } from './forge.js';
export { upCost };
/** 승천한 뒤에는 한 층을 오르면 한 단이 오를 만큼 든다 */
export const xpFor = (lv) => Math.round(lv < GODLV ? 22 * Math.pow(lv, 1.62) + 18 * lv : 60 * lv);
export const realmOf = (lv) => { let r = 0; REALMS.forEach(([l], i) => { if (lv >= l) r = i; }); return r; };
const pick = (a, r) => a[Math.min(a.length - 1, Math.floor(r() * a.length))];
const BASE = { atk: 1, hp: 1, mp: 1, haste: 1, move: 1 }; // calc 가 따로 더하는 것
let uid = 1; export const BAG = 60, BAR = 72; // 가방 칸, 무공 단축 칸
export function makeItem(lv, r, { slot, min = 0, luck = 0, type, like } = {}) {
  slot ??= pick(['weapon', 'weapon', 'armor', 'armor', 'helm', 'boots', 'neck', 'ring'], r); const x = r() + luck; const q = Math.max(min, x > 1.18 ? 4 : x > 0.965 ? 3 : x > 0.83 ? 2 : x > 0.5 ? 1 : 0); const pw = (1 + lv * 0.42) * (1 + q * 0.17), nm = Math.min(5, q + (lv > 14 ? 1 : 0));
  const it = { id: uid++, slot, q, lv, up: 0, aff: {}, sock: Math.min(slot === 'weapon' || slot === 'armor' ? 3 : slot === 'helm' || slot === 'boots' ? 2 : 1, Math.max(0, q - 1) + (r() < 0.4 ? 1 : 0)), gems: [] };
  if (slot === 'weapon') { it.type = type ?? (like && r() < 0.6 ? like : pick(Object.keys(WEAPONS).slice(q > 1 ? 1 : 0), r)); it.name = WEAPONS[it.type].n; it.atk = +(3.6 * pw * WEAPONS[it.type].atk).toFixed(1); }
  else if (slot === 'armor') { it.name = ARMORS[nm]; it.hp = Math.round(16 * pw); it.def = +(1.6 * pw).toFixed(1); }
  else if (slot === 'helm') { it.name = HELMS[nm]; it.hp = Math.round(7 * pw); it.def = +(0.7 * pw).toFixed(1); } else if (slot === 'boots') { it.name = BOOTS[nm]; it.hp = Math.round(5 * pw); it.def = +(0.8 * pw).toFixed(1); }
  else if (slot === 'neck') { it.name = pick(NECKS, r); it.hp = Math.round(8 * pw); it.mp = Math.round(4 * (1 + q)); } else { it.name = pick(RINGS, r); it.atk = +(1.3 * pw).toFixed(1); }
  const ks = Object.keys(AFFIX).filter((k) => AFFIX[k][2]); /* 신살 옵션은 이계상점의 물건에만 붙는다 */ for (let i = 0; i < Math.min(q, 4); i++) { const k = pick(ks, r); const [, a, b] = AFFIX[k]; it.aff[k] = (it.aff[k] || 0) + Math.round(a + (b - a) * r()); } return it;
}
export const itemName = (i) => `${i.god ? '' : RARITY[i.q][0] + ' '}${i.name}${i.up ? ' +' + i.up : ''}`;
export const itemScore = (i) => ((i.atk || 0) * 4 + (i.hp || 0) * 0.55 + (i.def || 0) * 3 + (i.mp || 0) * 0.5) * upMul(i.up) + Object.values(i.aff).reduce((a, b) => a + b, 0) * 0.35 * (1 + i.lv * 0.1);
export const price = (i) => Math.round((6 + i.lv * 3) * (1 + i.q * 1.3));
export class Hero {
  constructor(sect = 'gaebang') { this.sect = sect; this.lv = 1; this.xp = 0; this.gold = 0; this.gear = {}; this.bag = []; this.skills = {}; this.slots = []; this.perm = { atk: 0, hp: 0, mp: 0, haste: 0, move: 0 }; this.potions = 3; this.recipes = 0; this.kills = 0; this.stones = 0; this.gems = {}; this.keep = 0; this.pin = {}; this.buffs = []; this.pills = {}; this.eaten = {}; this.taint = {}; this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; }
  sum(k) { let s = 0; for (const i of Object.values(this.gear)) s += (i[k] || 0) * upMul(i.up); return s; }
  /** 백분율 보너스를 한데 모은다: 장비 옵션, 보석, 문파, 영웅과 신수 */
  bonus() { const B = {}, add = (k, v) => { B[k] = (B[k] || 0) + v; }; for (const i of Object.values(this.gear)) { for (const k in i.aff) add(k, i.aff[k] / 100 * (k === 'leech' ? 0.25 : 1)); if (i.rec) add('slay', i.rec * 0.01); for (const g of i.gems || []) { const [t, l] = g.split(':'); add(GEMS[t][i.slot === 'weapon' ? 'w' : 'a'][1], gemVal(t, +l, i.slot)); } } for (const o of [SECTS[this.sect].pas[2], ...this.buffs, Object.fromEntries(Object.entries(this.perm).filter(([k]) => !BASE[k]))]) for (const k in o) add(k, o[k]); return B; }
  aff(k) { return this.B[k] || 0; }
  calc() { const B = this.B = this.bonus(), b = (k) => B[k] || 0, realm = realmOf(this.lv), w = WEAPONS[this.gear.weapon?.type] ?? { spd: 1.05, reach: 2.6, e: 'fist' }, S = SECTS[this.sect]; this.realm = realm; this.own = this.gear.weapon?.type === S.w;
    const Z = this.soul || 1; this.atk = Z * (7 + this.lv * 2.3 + this.sum('atk')) * (1 + this.perm.atk + this.recipes * 0.006 + b('atk')) * (1 + realm * 0.05) * (this.own ? 1.1 : 1); this.maxHp = Math.round(Z * (95 + this.lv * 16 + this.sum('hp')) * (1 + this.perm.hp + b('hp'))); this.maxMp = Math.round((60 + this.lv * 3 + this.sum('mp')) * (1 + this.perm.mp + b('mp'))); this.def = (this.sum('def') + this.lv * 0.6) * (1 + b('def'));
    const wide = Math.min(realm, HUMAN) + Math.max(0, realm - HUMAN) * 0.3; /* 신급의 범위는 천천히 넓어진다 */ this.reach = w.reach * (1 + b('area')) * (1 + wide * 0.03); this.area = 1 + b('area') + wide * 0.04; this.haste = w.spd * (1 + b('haste') + this.perm.haste); this.move = 6.6 * Math.min(1.7, 1 + b('move') + this.perm.move); this.crit = 0.08 + b('crit'); this.critd = 2 + b('critd'); this.leech = Math.min(0.12, b('leech')); this.mpr = (4.5 + this.lv * 0.22) * (1 + b('mpr') + this.perm.mp); this.elem = this.own ? S.e : w.e; this.col = this.own ? S.col : null;
    this.hp = Math.min(this.hp ?? 1e9, this.maxHp); this.mp = Math.min(this.mp ?? 1e9, this.maxMp); this.power = Math.round(this.atk * 6 * (1 + this.crit * (this.critd - 1)) * this.haste + this.maxHp * 0.6 + this.def * 5 + Object.values(this.skills).reduce((a, x) => a + x * 12, 0)); return this; }
  /** 더 오를 수 없는 단. 99단 위는 탑에서 오른 층이 연다 */
  get top() { return Math.min(MAXLV, this.cap ?? GODLV - 1); }
  gain(xp) { const top = this.top; if (this.lv >= MAXLV) return 0; this.xp += xp; let up = 0; while (this.lv < top && this.xp >= xpFor(this.lv)) { this.xp -= xpFor(this.lv); this.lv++; up++; } if (this.lv >= top) this.xp = Math.min(this.xp, 3 * xpFor(this.lv)); /* 문턱에서도 세 단어치는 쌓아 둔다 */ if (up) { awaken(this); this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; } return up; }
  /** 갈아입기. 박아 둔 보석은 새 장비로 따라가고, 자리가 모자라면 주머니로 돌아온다 */
  wear(it) { const cur = this.gear[it.slot]; if (cur?.gems?.length) { for (const g of cur.gems.splice(0)) if (it.gems.length < it.sock) it.gems.push(g); else addGem(this, g); } this.gear[it.slot] = it; this.calc(); return cur; }
  /** pin: 손수 고른 자리는 더 좋은 것을 주워도 저절로 갈아입지 않는다 */
  loot(it, safe = false) { const cur = this.gear[it.slot]; if (!cur || (!this.pin[it.slot] && itemScore(it) > itemScore(cur))) { const o = this.wear(it); if (o) this.stash(o, safe); return 'equip'; } return this.stash(it, safe); }
  stash(it, safe) { if (!safe && !it.lock && it.q < this.keep) { this.gold += price(it); return 'sold'; } this.bag.push(it); if (this.bag.length > BAG) { const l = this.bag.filter((i) => !i.lock).sort((a, b) => itemScore(b) - itemScore(a)), x = l.pop() ?? it; this.bag.splice(this.bag.indexOf(x), 1); for (const g of x.gems || []) addGem(this, g); this.gold += price(x); } return 'bag'; }
  equip(id) { const i = this.bag.findIndex((b) => b.id === id); if (i < 0) return; const [it] = this.bag.splice(i, 1), cur = this.wear(it); if (cur) this.bag.push(cur); }
  /** 입어 보기: 박힌 보석까지 옮겼을 때의 몸을 재고 되돌린다 */
  look() { return { power: this.power, atk: this.atk, def: this.def, hp: this.maxHp, mp: this.maxMp, crit: this.crit, critd: this.critd, haste: this.haste, leech: this.leech, mpr: this.mpr, reach: this.reach, area: this.area, move: this.move, slay: this.aff('slay'), ward: this.aff('ward') }; }
  tryOn(it) { const cur = this.gear[it.slot], { hp, mp } = this; this.gear[it.slot] = { ...it, gems: [...(it.gems || []), ...(cur?.gems || [])].slice(0, it.sock) }; this.calc(); const o = this.look(); if (cur) this.gear[it.slot] = cur; else delete this.gear[it.slot]; this.calc(); this.hp = hp; this.mp = mp; return o; }
  /** 손수 입기: 그 자리를 고정한다 */
  don(id) { const it = this.bag.find((i) => i.id === id); if (!it) return; this.equip(id); this.pin[it.slot] = 1; }
  /** 자리마다 전투력이 가장 높은 것으로 갈아입고 고정을 푼다 */
  bestOn() { let n = 0; this.pin = {}; for (const slot of ['weapon', 'helm', 'armor', 'boots', 'neck', 'ring']) { let p = this.gear[slot] ? this.power : -1, b = null; for (const i of this.bag) if (i.slot === slot) { const x = this.tryOn(i).power; if (x > p) { p = x; b = i; } } if (b) { this.equip(b.id); n++; } } return n; }
  sell(id) { const i = this.bag.findIndex((b) => b.id === id); if (i < 0 || this.bag[i].lock) return 0; const [it] = this.bag.splice(i, 1); const p = price(it); for (const g of it.gems || []) addGem(this, g); this.gold += p; return p; }
  upgrade(slot, r = Math.random) { return forge(this, this.gear[slot], r) === 'ok'; }
  learn(id) { if (this.skills[id]) this.skills[id] = Math.min(MAXSK, this.skills[id] + 1); else { this.skills[id] = 1; this.seat(id); } this.calc(); }
  drink(e, r) { let f = e.f; if (!f) { const x = r(); f = x < 0.12 ? { hp: -0.05 } : x < 0.4 ? { hp: 0.2 } : x < 0.7 ? { atk: 0.13 } : { atk: 0.08, hp: 0.08, mp: 0.08 }; } for (const k in f) this.perm[k] = (this.perm[k] || 0) + f[k]; this.calc(); this.hp = this.maxHp; this.mp = this.maxMp; return f; }
  /** 탑과 신급의 무공은 칸이 차 있으면 다른 문파의 가장 약한 무공과 자리를 바꾼다 */
  seat(id) { if (this.slots.length < BAR) return this.slots.push(id); if (SECTS[SKILLS[id].sect] && SKILLS[id].sect !== this.sect) return 0; const l = this.slots.filter((k) => SECTS[SKILLS[k].sect] && SKILLS[k].sect !== this.sect).sort((a, b) => SKILLS[a].mul - SKILLS[b].mul); if (l.length) this.slots[this.slots.indexOf(l[0])] = id; return l.length; }
  /** 아직 못 배운 제 문파 무공은 경지에 맞춰 차례로 나온다 */
  canArt(k) { const s = SKILLS[k], a = SECTS[this.sect].sk; if (SECTS[s.sect] && s.sect !== this.sect) return this.lv >= [0, 18, 26, 40][s.tier]; /* 만류귀종: 초절정부터 다른 문파의 무공도 모두 익힐 수 있다. 칸이 모자라면 무공 창에서 바꿔 쓴다 */ return s.sect === this.sect && this.lv >= [0, 1, 12, 28][s.tier] && a.every((x) => !(SKILLS[x].tier < s.tier) || this.skills[x]); }
  /** 다 익힌 비급은 빼고, 셋이 안 되면 영약으로 채운다. 무공을 거의 다 익히면 고를 비급이 모자란다 */
  brim(l, r) { const o = l.filter((x) => x.kind !== 'book' || (this.skills[x.id] || 0) < MAXSK), p = ELIXIRS.filter((e) => !o.some((x) => x.id === e.id)); while (o.length < 3) o.push({ kind: 'pill', id: p.splice(Math.floor(r() * p.length), 1)[0].id }); return o; }
  offer(kind, r, lv) { if (kind === 'book') { const p = Object.keys(SKILLS).filter((k) => (this.skills[k] || 0) < MAXSK && (this.skills[k] || !SKILLS[k].sect || this.canArt(k))).map((k) => [k, (this.skills[k] ? 1 : 0) + (r() - 0.5) * 1.7 - (SKILLS[k].sect === this.sect ? 0.35 : SECTS[SKILLS[k].sect] && !this.skills[k] ? -0.9 : 0)]).sort((a, b) => a[1] - b[1]); const no = p.findIndex(([k]) => !this.skills[k]); if (no > 2) p.splice(2, 0, ...p.splice(no, 1)); /* 없는 무공이 남았으면 셋 가운데 하나는 꼭 없는 무공 */ return this.brim(p.slice(0, 3).map(([id]) => ({ kind, id })), r); } if (kind === 'pill') { const p = ELIXIRS.slice(); const o = []; while (o.length < 3) o.push({ kind, id: p.splice(Math.floor(r() * p.length), 1)[0].id }); return o; } return ['weapon', r() < 0.5 ? 'armor' : r() < 0.5 ? 'helm' : 'boots', r() < 0.5 ? 'neck' : 'ring'].map((slot) => ({ kind, item: makeItem(lv + 2, r, { slot, min: 2, luck: 0.12, like: SECTS[this.sect].w }) })); }
  save() { const { pin, sect, lv, xp, gold, gear, bag, skills, slots, perm, potions, recipes, kills, stones, gems, keep, pills, eaten, taint } = this; return { pin, sect, lv, xp, gold, gear, bag, skills, slots, perm, potions, recipes, kills, stones, gems, keep, pills, eaten, taint }; }
  static load(d) { const h = new Hero(d.sect); Object.assign(h, d); for (const i of [...h.bag, ...Object.values(h.gear)]) { uid = Math.max(uid, i.id + 1); i.gems ??= []; i.sock ??= Math.max(0, i.q - 1); } for (const k in h.skills) if (h.slots.length < BAR && !h.slots.includes(k)) h.slots.push(k); /* 여섯 칸이던 때의 저장 */ h.hp = h.mp = undefined; h.calc(); h.hp = h.maxHp; h.mp = h.maxMp; return h; }
}
