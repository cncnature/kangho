// 이어지는 상태 (저장 대상): 문파, 성장, 영웅과 신수, 이야기 진행
import { LVS, ZONES } from './data.js'; import './homes.js'; import { SECTS } from './sects.js'; import { ROUTE, chLv, placeOf } from './story.js'; import { storyOf, slotOf } from './who.js';
import { soul } from './heaven.js'; import { capOf, repay } from './god.js'; import { guildBuff } from './guild.js'; import { loveBuff } from './love.js'; import { Bowl } from './bowl.js'; import { Hero, makeItem } from './hero.js'; import { HEROES, PETS, heroMul, petMul, gain, MAXSTAR } from './roster.js'; import { fresh, towerBuff, floorLv, rankOf } from './tower.js'; import { crossBuff, moveIn } from './cross.js'; import { realmBuff } from './realms.js'; import { stock, STOCK_T, REFRESH } from './forge.js';
export const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const SEED = 100000; // 처음 쥐여 주는 엽전
const AUTO = { pick: 1, potion: 0.4, pour: 1, burst: 1, story: 1, boss: 1, off: [] };
export class Game {
  constructor(seed = Date.now() % 1e9, sect = 'gaebang', man = false) { this.man = !!man; this.rng = mulberry(seed); this.sect = sect; this.hero = new Hero(sect); this.hero.gold = SEED; this.bowl = new Bowl(); this.quest = 0; this.count = 0; this.heroes = {}; this.team = [null, null]; this.pets = {}; this.pet = null; this.due = []; /* 아직 고르지 않은 기연. 창을 닫아도 사라지지 않는다 */ this.pity = {}; this.free = { hero: 1, pet: 1 }; this.fates = {}; this.beaten = {}; this.time = 0; this.tier = 0; this.shelf = null; this.shelfAt = 0; this.auto = { ...AUTO, off: [] }; /* 무림대회 우승, 문파마다 쌓인 원한, 갚은 원한 */ this.cups = []; this.grudge = {}; this.settled = {}; this.tower = fresh(); }
  get quests() { return storyOf(this.sect, this.man); } get slot() { return slotOf(this.sect, this.man); } get q() { return this.quests[this.quest]; } get route() { return ROUTE[this.sect]; } get weapon() { return SECTS[this.sect].w; } get done() { return this.q.t === 'free'; }
  sectSkills() { return SECTS[this.sect].sk; }
  /** 이야기 순서에 따라 사냥터의 세기가 정해진다. 결말 뒤에는 모든 곳이 세진다 */
  zoneLv(id) { if (ZONES[id].tower) return this.trial?.lv ?? floorLv(this.tower.at); if (this.done) return Math.max(chLv(this.q.ch), this.hero.lv - 3) + this.tier * 4; const q = this.q; if (ZONES[id].arena) return this.hero.lv; return q.act ? Math.max(chLv(q.ch), this.hero.lv - 4) : ZONES[id].home ? LVS[q.ch] ?? LVS[5] : LVS[this.route.indexOf(id)] ?? LVS[5]; }
  /** 지금이 몇 부인가 (0부터) */
  get act() { return this.q.act; }
  /** 지금 갈 수 있는 곳 */
  opened() { if (this.done || this.q.act) return null; const s = new Set(['arena']); for (let i = 0; i <= this.quest; i++) if (this.quests[i].zone) s.add(this.quests[i].zone); return s; }
  can(id) { const o = this.opened(); return !o || o.has(id); }
  /** 함께 다니는 영웅과 신수가 주는 힘 */
  fit() { const b = []; for (const id of this.team) if (id) { const d = HEROES[id]; b.push({ atk: 0.02 * (d.star - 2) * (1 + (this.heroes[id] || 0) * 0.2) }); } if (this.pet) { const k = petMul(this.pets[this.pet] || 0), o = PETS[this.pet].b, r = {}; for (const i in o) r[i] = o[i] * k; b.push(r); } b.push({ atk: 0.004 * Object.keys(this.heroes).length, hp: 0.006 * Object.keys(this.pets).length }); b.push(towerBuff(this), crossBuff(this), realmBuff(this), guildBuff(this), loveBuff(this)); this.hero.buffs = b; this.hero.soul = soul(this.tower); this.hero.cap = capOf(this.tower); this.hero.calc(); }
  setTeam(i, id) { if (id && this.heroes[id] === undefined) return; const j = this.team.indexOf(id); if (id && j >= 0) this.team[j] = this.team[i]; this.team[i] = id; this.fit(); }
  setPet(id) { if (id && this.pets[id] === undefined) return; this.pet = id; this.fit(); }
  /** 신비상인의 물건 */
  wares(force) { if (force || !this.shelf || this.time - this.shelfAt > STOCK_T) { this.shelf = stock(this, makeItem); this.shelfAt = this.time; } return this.shelf; }
  reroll() { if (this.hero.gold < REFRESH) return false; this.hero.gold -= REFRESH; this.wares(true); return true; }
  save() { const { sect, man, quest, count, heroes, team, pets, pet, pity, free, fates, beaten, tier, shelf, shelfAt, auto, cups, grudge, settled, tower } = this; return JSON.stringify({ v: 2, qv: 2, seed: SEED, sect, man, hero: this.hero.save(), quest, count, heroes, team, pets, pet, pity, free, fates, beaten, tier, shelf, shelfAt, auto, cups, grudge, settled, tower, due: this.due, known: [...this.bowl.known], time: Math.round(this.time) }); }
  static load(s) { let d = JSON.parse(s); if (d.v === 1) d = migrate(d); if (d.v !== 2 || !SECTS[d.sect]) return null; const g = new Game(undefined, d.sect, d.man); g.hero = Hero.load({ ...d.hero, sect: d.sect }); if (!d.seed) g.hero.gold += SEED; for (const k of ['quest', 'count', 'heroes', 'team', 'pets', 'pet', 'pity', 'free', 'fates', 'beaten', 'tier', 'shelf', 'shelfAt', 'time', 'cups', 'grudge', 'settled', 'due']) if (d[k] !== undefined) g[k] = d[k]; if (!d.due && g.hero.lv > 1) for (const kind of ['book', 'gear', 'book', 'book', 'gear']) g.due.push({ kind, i: 0, offer: g.hero.offer(kind, g.rng, g.hero.lv) }); /* 한때 고른 비급과 보물이 사라지던 때의 저장에는 다섯 번을 돌려준다 */ Object.assign(g.auto, d.auto); Object.assign(g.tower, d.tower); moveIn(g.tower, d.tower, rankOf); const rise = repay(g); if (rise) g.rose = rise; /* 불러온 자리에서 한 번 알린다 */ g.quest = Math.min(placeOf(d), g.quests.length - 1); g.bowl.known = new Set(d.known); g.fit(); return g; }
  /** 할 일 한 단계를 마친다 */
  complete(ev) {
    const q = this.q, h = this.hero; if (q.give?.s) h.learn(this.sectSkills()[q.give.s - 1]); if (q.start) h.loot(makeItem(1, () => 0, { slot: 'weapon', type: this.weapon, min: 1 }), true); let join = null; if (q.hero) { join = q.hero; gain(this, 'hero', join); }
    const up = h.gain(q.xp), pay = Math.round(q.xp * 1.6 + (q.t === 'talk' ? 0 : 60)); h.gold += pay; if (q.t !== 'talk') h.stones += q.t === 'boss' ? 6 : 2; this.quest = Math.min(this.quests.length - 1, this.quest + 1); this.count = 0; if (this.done) this.shelf = null; if (q.last) { this.tier = 0; this.free.hero = (this.free.hero || 0) + 1; this.free.pet = (this.free.pet || 0) + 1; h.stones += 30; h.loot(makeItem(chLv(q.ch) + 4, this.rng, { slot: 'weapon', type: this.weapon, min: 4 })); h.loot(makeItem(chLv(q.ch) + 4, this.rng, { slot: 'armor', min: 3 })); ev.push({ k: 'act', n: q.act + 1 }); } ev.push({ k: 'quest', done: q, next: this.q, up, pay, join }); if (up) ev.push({ k: 'level', up }); }
}
/** 첫 판(개방 이야기 하나뿐이던 때)의 저장을 옮긴다 */
function migrate(d) { const heroes = {}; for (const a of d.allies || []) heroes[a] = 0; const team = [...(d.allies || []), null, null].slice(0, 2); return { ...d, v: 2, sect: 'gaebang', quest: d.quest >= 17 ? d.quest + 2 : d.quest, count: 0, heroes, team }; }
export { HEROES, PETS, heroMul, petMul, MAXSTAR };
