// 두 세계의 순환: 승급 심사와 돌발 게이트, 건너가는 짐, 돌아갈 길을 건 외길, 헌터 아티팩트, 세계마다 다른 싸움의 흐름.
// 저장하는 것은 모두 g.tower 안에 있다. tower.js 를 불러오지 않아야 서로 물리지 않는다.
import { FOES, ZONES, SKILLS, REALMS } from './data.js';
const hyp = Math.hypot;
export const crossFresh = () => ({ v: 2, pack: [], on: {}, side: null, since: 0, oath: null, kept: {}, arts2: {}, eq: null, brand: null, sent: [], trod: {}, rift: null, guild: null, twin: null });
/** 예전 저장: 이미 오른 층만큼의 등급은 심사 없이 인정한다 */
export function moveIn(T, d, rankOf) { if (d && !d.v) { T.rank = rankOf(T.top); T.v = 2; } return T; }

// ── 경지가 능력치의 한계를 연다
export const statCap = (g) => 10 + 8 * g.hero.realm;

// ── 승급 심사. 층을 오르면 자격이 생기고, 심사를 이겨야 등급이 오른다
export const EXAMS = [null,
  { kind: 'slay', need: 25, limit: 75, ttl: '첫 측정', d: '75초 안에 스물다섯을 쓰러뜨린다' },
  { kind: 'hold', need: 35, dry: 1, ttl: '맨몸 버티기', d: '금창약 없이 35초를 버틴다' },
  { kind: 'link', need: 4, limit: 90, ttl: '연계 시험', d: '90초 안에 연계를 네 번 터뜨린다' },
  { kind: 'gate', need: 1, limit: 120, boss: 'tw_x4', ttl: '교관 대련', d: '두 시간째 웃지 않는 교관을 120초 안에 꺾는다' },
  { kind: 'slay', need: 90, limit: 100, dry: 1, ttl: '게이트 봉쇄', d: '금창약 없이, 100초 안에 아흔을 쓰러뜨린다' },
  { kind: 'gate', need: 1, limit: 180, boss: 'tw_x6', ttl: '현상 수배범', d: '협회가 십 년째 못 잡은 S급 흑월을 꺾는다' },
  { kind: 'gate', need: 1, limit: 200, dry: 1, boss: 'tw_x7', ttl: '측정기 앞에서', d: '금창약 없이, 측정기가 불러낸 가장 강한 나를 꺾는다' }];
const boss = (id, n, m, e, hp, s, moves, o = {}) => { FOES[id] = { n, m, e, boss: 1, hp, atk: 2.4, sp: 5.4, r: 2.8, clip: 'slam', s, moves, ...o }; };
boss('tw_x4', '교관 백태산', 'soldier', 'fist', 75, 1.35, ['leap', 'fan'], { tint: [0.7, 0.9, 1.2] });
boss('tw_x6', 'S급 수배범 흑월', 'assassin', 'yin', 150, 1.2, ['leap', 'fan', 'orbs', 'beam'], { clip: 'slice', tint: [0.55, 0.45, 0.8] });
boss('tw_x7', '측정기 속의 나', 'self', 'blade', 190, 1.1, ['leap', 'fan', 'beam', 'graves']);

// ── 돌발 게이트: 오래 돌보지 않은 사냥터가 서울로 새어 나온다
export const MUTS = { heavy: ['무거운 공기', '경공이 느리게 돌아온다'], thirst: ['메마른 단전', '내공이 저절로 차지 않고, 적을 베어야 찬다'], rage: ['날뛰는 문', '적의 힘이 30% 세다'], swarm: ['쏟아지는 문', '정예가 다섯 배로 나온다'] };
export const RIFTS = 3;
export function riftDay(g, now) { const T = g.tower; if (T.rift?.d !== now) T.rift = { d: now, n: 0 }; return T.rift; }
export function leak(g) { const l = Object.keys(ZONES).filter((z) => { const d = ZONES[z]; return !d.safe && !d.arena && !d.tower && !d.modern && !d.home && d.foes?.length > 1 && g.can(z); }); return l.sort((a, b) => (g.tower.trod[a] || 0) - (g.tower.trod[b] || 0))[0] ?? 'camp'; }
export function riftOf(g, now) { const r = riftDay(g, now); if (r.n >= RIFTS) return null; const k = [...(now + r.n)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), W = twinOf(g, now), twin = !!W && !W.h, z = twin ? W.z : leak(g), half = twin && W.m >= TWIN ? 0.5 : 1; return { t: 'rift', from: z, twin, mut: Object.keys(MUTS)[k % 4], kind: k % 3 ? 'slay' : 'hold', need: Math.round((k % 3 ? 60 : 45) * half), lv: Math.max(3, g.hero.lv - 1), band: Math.min(9, Math.floor(g.hero.lv / 10)) }; }

// ── 쌍문 경보: 60층부터 날마다 한 번, 같은 문이 두 세계에서 함께 터진다. 강호 쪽을 먼저 막으면 서울 쪽이 절반으로 준다
export const TWIN = 40, TWINPAY = 20;
export function twinOf(g, now) { const T = g.tower; if (Math.max(T.top, T.best || 0) < 60) return null; if (T.twin?.d !== now) T.twin = { d: now, z: leak(g), m: 0, h: 0, got: 0 }; return T.twin; }
export function twinPay(g) { const T = g.tower, w = T.twin; if (!w || w.got || w.m < TWIN || !w.h) return false; w.got = 1; T.ms += TWINPAY; T.extra += 1; g.fit(); return true; }

// ── 길드: E급부터 들어간다. 옮길 수 있고, 키우면 파견 자리와 벌이가 는다
export const GUILDS = { lamp: ['등불 길드', '작지만 돌아올 사람을 기다리며 불을 켜 둔다', { hp: 0.03, regen: 0.001 }], blue: ['청류 길드', '돈이 많고 계약서가 두껍다', { gold: 0.15 }], iron: ['모루 길드', '남들이 피하는 문만 골라 들어간다', { atk: 0.03 }] };
export const GMAX = 5, MOVE = 10, growCost = (g) => 8 * (g.tower.guild?.lv || 1);
export function joinGuild(g, id) { const T = g.tower; if (!GUILDS[id] || T.rank < 1 || T.guild?.id === id || (T.guild && T.ms < MOVE)) return false; if (T.guild) T.ms -= MOVE; T.guild = { id, lv: Math.max(1, (T.guild?.lv || 1) - 1) }; g.fit(); return true; }
export function growGuild(g) { const T = g.tower, c = growCost(g); if (!T.guild || T.guild.lv >= GMAX || T.ms < c) return false; T.ms -= c; T.guild.lv++; g.fit(); return true; }

// ── 비급 각인: 강호의 비급 하나를 헌터 스킬로 바꾼다. 현세계에서 연계가 두 칸씩 쌓인다
export const BRAND = 5;
export function brandIt(g, id) { const T = g.tower; if (T.rank < 1 || T.brand === id || !g.hero.skills[id] || T.ms < BRAND) return false; T.ms -= BRAND; T.brand = id; return true; }

// ── 헌터 아티팩트: 연계가 다섯에 닿으면 스스로 터진다. 돌발 게이트에서 나온다
export const RELICS = {
  volt: ['감전 장갑', '벼락이 가까운 적 여덟을 잇는다', 0xffe04a], frost: ['냉각 캡슐', '둘레를 얼린다', 0x9ae8ff], grav: ['중력추', '적을 한 점으로 모아 터뜨린다', 0x9a7aff], drone: ['요격 드론', '다섯 곳을 포격한다', 0xff8a4a], wall: ['방벽 발생기', '적을 밀어내고 체력을 되찾는다', 0x5fffc8] };
export const RELMAX = 5;
export function findRelic(g) { const o = g.tower.arts2, l = Object.keys(RELICS).filter((k) => (o[k] || 0) < RELMAX); if (!l.length) return null; const m = Math.min(...l.map((k) => o[k] || 0)), c = l.filter((k) => (o[k] || 0) === m), k = c[Math.floor(g.rng() * c.length)]; o[k] = (o[k] || 0) + 1; g.tower.eq ??= k; return k; }

// ── 건너가는 짐: 만든 세계에서는 잠들어 있고, 다른 세계에서만 힘을 낸다. 여러 번 건널수록 익는다
export const GOODS = {
  stim: { from: 'h', n: '전투 자극제', d: '공격 속도', f: { haste: 0.12 }, cost: 4, req: 0 }, alloy: { from: 'h', n: '합금 숫돌', d: '공격력', f: { atk: 0.12 }, cost: 6, req: 3 }, vest: { from: 'h', n: '방탄 안감', d: '받는 피해 감소', f: { guard: 0.1 }, cost: 8, req: 5 }, lens: { from: 'h', n: '탐지 렌즈', d: '엽전과 치명타', f: { gold: 0.5, crit: 0.05 }, cost: 10, req: 7 },
  pill: { from: 'm', n: '영단 고약', d: '체력과 회복', f: { hp: 0.15, regen: 0.004 }, cost: 2500, req: 0 }, wine: { from: 'm', n: '백 년 묵은 술', d: '내공 회복', f: { mpr: 0.5 }, cost: 4000, req: 1 }, charm: { from: 'm', n: '벽사 부적', d: '치명타', f: { crit: 0.06, critd: 0.2 }, cost: 7000, req: 3 }, sutra: { from: 'm', n: '심법 필사본', d: '내공과 재사용 시간', f: { mp: 0.2, cdr: 0.1 }, cost: 12000, req: 5 } };
export const LAST = 240, RIPE = 30; // 연 짐이 가는 시간(초), 한 번 건넌 것으로 치는 처치 수
export const packMax = (g) => Math.min(5, 2 + (g.tower.rank >> 1));
export const needOf = (id) => (GOODS[id].from === 'h' ? `${REALMS[GOODS[id].req][1]} 경지` : null);
/** 현세계의 물건은 강호의 경지가, 강호의 물건은 헌터 등급이 열어 준다 */
export const openGood = (g, id) => (GOODS[id].from === 'h' ? g.hero.realm : g.tower.rank) >= GOODS[id].req;
export const power = (p) => 1 + 0.25 * Math.min(4, Math.max(0, p.age - 1));
export function buyGood(g, id, side) { const o = GOODS[id], T = g.tower; if (!o || o.from !== side || !openGood(g, id) || T.pack.length >= packMax(g)) return false; if (side === 'h') { if (T.ms < o.cost) return false; T.ms -= o.cost; } else { if (g.hero.gold < o.cost) return false; g.hero.gold -= o.cost; } T.pack.push({ id, age: 0 }); return true; }
export function useGood(g, i, side) { const T = g.tower, p = T.pack[i]; if (!p || GOODS[p.id].from === side) return false; T.pack.splice(i, 1); T.on[p.id] = { t: LAST, p: power(p) }; g.fit(); return true; }
export function dropGood(g, i) { return !!g.tower.pack.splice(i, 1).length; }
/** 세계를 건넜다. 열어 둔 짐의 힘은 따라오지 않는다 */
export function crossOver(g, side) { const T = g.tower; if (T.side === side) return false; const first = T.side === null; T.side = side; if (first) return false; const ripe = T.since >= RIPE; for (const p of T.pack) if (!p.age || ripe) p.age++; T.since = 0; if (Object.keys(T.on).length) { T.on = {}; g.fit(); } return true; }
export function crossBuff(g) { const o = {}; for (const [k, { p }] of Object.entries(g.tower?.on || {})) for (const b in GOODS[k].f) o[b] = (o[b] || 0) + GOODS[k].f[b] * p; const G = g.tower?.guild; if (G) for (const [b, x] of Object.entries(GUILDS[G.id][2])) o[b] = (o[b] || 0) + x * G.lv; return o; }

// ── 외길: 돌아갈 길을 스스로 끊고 담보를 건다. 다 해내면 갑절로 돌려받고, 쓰러지면 잃는다
export const OATHS = {
  m1: { side: 'm', n: '백 걸음 외길', d: '강호에서 백을 벤다', need: 100, stake: 6, pay: 15, pt: 1 }, m2: { side: 'm', n: '이름을 건 외길', d: '강호에서 삼백을 벤다', need: 300, stake: 15, pay: 40, pt: 2 },
  h1: { side: 'h', n: '세 층 외길', d: '탑의 층 셋을 깬다', need: 3, stake: 6, pay: 15, pt: 1 }, h2: { side: 'h', n: '열 층 외길', d: '탑의 층 열을 깬다', need: 10, stake: 15, pay: 40, pt: 3 } };
export function swear(g, id, side) { const o = OATHS[id], T = g.tower; if (!o || T.oath || o.side !== side || T.ms < o.stake) return false; T.ms -= o.stake; T.oath = { id, got: 0 }; return true; }
/** 외길을 한 걸음 나아간다. 끝나면 받은 것을 돌려준다. 능력치는 외길마다 하루 한 번 */
export function walk(g, side, now) { const T = g.tower, o = T.oath && OATHS[T.oath.id]; if (!o || o.side !== side || ++T.oath.got < o.need) return null; const id = T.oath.id, pt = T.kept[id] === now ? 0 : o.pt; T.kept[id] = now; T.oath = null; T.ms += o.pay; T.extra += pt; return { id, ms: o.pay, pt }; }
export function breakOath(g) { const o = g.tower.oath; g.tower.oath = null; return o ? { id: o.id, stake: OATHS[o.id].stake } : null; }
export const FIRST = 3; // 서울에 처음 온 날, 돌아가는 문이 다시 열리는 층
/** 지금 이 세계를 떠날 수 없는 까닭. 떠날 수 있으면 null */
export function sealed(g, from, to) { const a = !!ZONES[from]?.modern, b = !!ZONES[to]?.modern, T = g.tower; if (a === b) return null; if (T.oath) { const o = OATHS[T.oath.id]; return `${o.n}을 걷는 중입니다. ${o.d} (${T.oath.got}/${o.need})`; } if (a && Math.max(T.top, T.best || 0) < FIRST && T.seen.seoul) return `탑의 ${FIRST}층을 깨야 강호로 가는 문이 열립니다. 지금 ${T.top}층까지 올랐습니다.`; return null; }

// ── 파견: 쉬는 제자를 도시로 보내 일을 시킨다
export const JOB = 480, jobs = (g) => g.tower.guild?.lv || 1;
export const idle = (g) => g.tower.men.filter((t) => !g.tower.squad.includes(t) && !g.tower.sent.some((s) => s.t === t));
export function send(g, t) { const T = g.tower; if (T.sent.length >= jobs(g) || !idle(g).includes(t)) return false; T.sent.push({ t, at: g.time + JOB }); return true; }
export function report(g) { const T = g.tower, l = T.sent.filter((s) => g.time >= s.at); if (!l.length) return null; T.sent = T.sent.filter((s) => g.time < s.at); const o = { ms: 0, gold: 0, n: l.length }; for (const s of l) { const f = +s.t.slice(4) || 5; o.ms += 2 + Math.floor(f / 20); o.gold += 1500 + f * 120; } const m = 1 + 0.1 * (T.guild?.lv || 0); o.ms = Math.round(o.ms * m); o.gold = Math.round(o.gold * m); T.ms += o.ms; g.hero.gold += o.gold; return o; }

// ── 싸움의 흐름 (World 에 섞는다). 강호는 합, 현세계는 연계
const BEATS = { fire: 'venom', venom: 'fist', fist: 'blade', blade: 'yin', yin: 'fire' };
export const beats = (a, b) => BEATS[a] === b;
export const Flow = {
  flow(e) { const F = this.fw; let m = 1 + F.n * (this.z.modern ? 0.05 : 0.04); if (!this.z.modern && e && beats(this.g.hero.elem, e)) m *= 1.12; return m; },
  /** 강호: 경공으로 공격을 꿰뚫으면 합이 쌓이고, 내공이 돌아오며, 받은 힘을 되돌려 준다 */
  parry() { const F = this.fw, h = this.g.hero, P = this.P; if (this.z.modern || F.cd > 0) return; F.cd = 0.35; F.t = 6; F.n = Math.min(5, F.n + 1); h.mp = Math.min(h.maxMp, h.mp + h.maxMp * 0.05); this.area({ x: P.x, z: P.z, r: 3.4 * h.area, mul: 0.7 + F.n * 0.15, kb: 9, up: 2, e: h.elem, src: 's' }); this.emit('parry', { n: F.n, x: P.x, z: P.z }); },
  /** 현세계: 서로 다른 기술을 이으면 연계가 쌓이고(같은 기술을 거듭하면 쌓이지 않는다), 다섯에서 아티팩트가 터진다 */
  link(id) { const F = this.fw, T = this.g.tower; if (!this.z.modern) return; if (id === F.last) { F.n = Math.max(1, F.n); return; } F.n += id === T.brand ? 2 : 1; F.last = id; F.t = 5; if (F.n >= 5) this.discharge(); },
  discharge() { const F = this.fw, g = this.g, P = this.P, T = g.tower, k = T.eq, lv = T.arts2[k] || 0, m = 1 + lv * 0.18, A = g.hero.area; F.n = 0; F.last = null; if (this.fl?.kind === 'link' && this.fl.st === 'go') this.fl.got++; for (const c in P.cd) P.cd[c] *= 0.75;
    const c = this.crowded(12, 5) || { x: P.x, z: P.z }, boom = (x, z, r, mul, fx, e, o = {}) => { this.area({ x, z, r: r * A, mul: mul * m, kb: 8, up: 5, e, ...o }); this.emit('fx', { fx, x, z, r: r * A, e, delay: o.delay || 0 }); };
    if (k === 'volt') this.lightning({ x: c.x, z: c.z }, 8, 2.4 * m, RELICS.volt[2], 's'); else if (k === 'frost') boom(P.x, P.z, 8, 2.2, 'frost', 'yin', { status: 'yin', delay: 0.1 }); else if (k === 'grav') { this.area({ x: c.x, z: c.z, r: 8 * A, mul: 0.05, kb: 0, e: 'fist', life: 1, tick: 0.25, pull: 14 }); boom(c.x, c.z, 7, 2.8, 'burst', 'fist', { delay: 1.05 }); } else if (k === 'drone') for (let i = 0; i < 5; i++) { const a = i * 1.257, d = i ? 3.4 : 0; boom(c.x + Math.sin(a) * d, c.z + Math.cos(a) * d, 2.8, 1.1, 'pillar', 'fire', { delay: 0.15 + i * 0.1 }); } else { if (k === 'wall') { g.hero.hp = Math.min(g.hero.maxHp, g.hero.hp + g.hero.maxHp * (0.05 + lv * 0.01)); P.inv = Math.max(P.inv, 0.8); } boom(P.x, P.z, 6.5, 2, 'burst', g.hero.elem, { kb: 16 }); }
    this.emit('linked', { k2: k, x: P.x, z: P.z, c: RELICS[k]?.[2] ?? 0x5ad0ff }); },
  stepFlow(dt) { const F = this.fw, T = this.g.tower; F.cd -= dt; if (F.n && (F.t -= dt) <= 0) { F.n = 0; F.last = null; } let end = false; for (const k in T.on) if ((T.on[k].t -= dt) <= 0) { delete T.on[k]; end = true; this.emit('spent', { id: k }); } if (end) this.g.fit(); } };
