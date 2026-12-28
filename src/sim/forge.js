// 강화, 소울 보석, 신비상인
import { SKILLS, WEAPONS, MAXSK, ELIXIRS } from './data.js';
export const MAXUP = 15; const RT = [1, 1, 1, 1, 1, 1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.42, 0.34, 0.27, 0.2];
export const upMul = (u) => 1 + 0.1 * Math.min(u, 9) + 0.2 * Math.max(0, u - 9);
/** 성공률: 실패할 때마다 정성이 쌓여 10%씩 오른다. 실패해도 단계는 내려가지 않는다 */
export const upRate = (i) => (i.up >= MAXUP ? 0 : Math.min(1, RT[i.up] + (i.luck || 0) * 0.1)), upStone = (i) => (i.up < 5 ? 0 : i.up - 4);
export const upCost = (i) => Math.round((14 + i.lv * 7) * (1 + i.up * 0.75) * (1 + i.q * 0.3) * (i.up > 8 ? 1.6 : 1));
export function forge(h, it, r) { if (!it || it.up >= MAXUP) return null; const c = upCost(it), s = upStone(it); if (h.gold < c || h.stones < s) return null; h.gold -= c; h.stones -= s; if (r() < upRate(it)) { it.up++; it.luck = 0; h.calc(); return 'ok'; } it.luck = (it.luck || 0) + 1; return 'fail'; }
/** 강화 계승: 새 장비로 단계를 옮긴다 (한 단계 줄어든다) */
export const inheritCost = (a) => 200 + a.up * 120;
export function inherit(h, from, to) { if (!from || !to || from.slot !== to.slot || from.up - 1 <= to.up) return false; const c = inheritCost(from); if (h.gold < c) return false; h.gold -= c; to.up = from.up - 1; from.up = 0; h.calc(); return true; }
// 소울 보석: 무기에 박을 때와 옷에 박을 때 효과가 다르다. v = 1급 값
export const GEMS = {
  ruby: { n: '적혈석', c: 0xff4a4a, w: ['공격력', 'atk', 0.05], a: ['최대 체력', 'hp', 0.05] }, dia: { n: '살성석', c: 0xf4f8ff, w: ['치명타 확률', 'crit', 0.03], a: ['회피', 'dodge', 0.02] }, ame: { n: '파천석', c: 0xb06aff, w: ['치명타 피해', 'critd', 0.12], a: ['최대 내공', 'mp', 0.08] }, eme: { n: '만독석', c: 0x5fe03a, w: ['독 (1초마다 공격력의)', 'poison', 0.20], a: ['체력 재생', 'regen', 0.003] },
  gar: { n: '염화석', c: 0xff7a2a, w: ['화염 (1초마다 공격력의)', 'burn', 0.20], a: ['가시 (맞으면 공격력의)', 'thorns', 0.6] }, sap: { n: '빙정석', c: 0x6ac8ff, w: ['빙결 확률', 'freeze', 0.025], a: ['방어력', 'def', 0.08] }, top: { n: '뇌전석', c: 0xffe04a, w: ['벼락 확률', 'bolt', 0.05], a: ['이동 속도', 'move', 0.03] }, blood: { n: '혈월석', c: 0xc81a4a, w: ['흡혈', 'leech', 0.006], a: ['피해 감소', 'guard', 0.02] } };
export const GEM_IDS = Object.keys(GEMS), GMAX = 6, gemVal = (t, l, slot) => (GEMS[t][slot === 'weapon' ? 'w' : 'a'][2]) * (1 + (l - 1) * 0.7), gemName = (k) => { const [t, l] = k.split(':'); return `${l}급 ${GEMS[t].n}`; };
export const addGem = (h, k, n = 1) => { h.gems[k] = (h.gems[k] || 0) + n; if (h.gems[k] <= 0) delete h.gems[k]; };
export const randGem = (r, lv) => GEM_IDS[Math.floor(r() * GEM_IDS.length)] + ':' + (1 + (r() < lv / 60 ? 1 : 0) + (r() < lv / 200 ? 1 : 0));
export function socket(h, it, k) { if (!it || !h.gems[k] || it.gems.length >= it.sock) return false; addGem(h, k, -1); it.gems.push(k); h.calc(); return true; }
export function unsocket(h, it, i) { const k = it?.gems[i]; if (!k) return false; it.gems.splice(i, 1); addGem(h, k); h.calc(); return true; }
export function fuse(h, k) { const [t, l] = k.split(':'); if ((h.gems[k] || 0) < 3 || +l >= GMAX) return null; addGem(h, k, -3); const n = `${t}:${+l + 1}`; addGem(h, n); return n; }
export function fuseAll(h) { let n = 0, go = true; while (go) { go = false; for (const k of Object.keys(h.gems)) if (fuse(h, k)) { n++; go = true; } } return n; }
export const drillCost = (it) => 800 * (it.sock + 1) ** 2, SOCKMAX = { weapon: 3, armor: 3, helm: 2, boots: 2, neck: 1, ring: 1 };
export function drill(h, it) { if (!it || it.sock >= SOCKMAX[it.slot]) return false; const c = drillCost(it); if (h.gold < c) return false; h.gold -= c; it.sock++; return true; }
// ── 신비상인 묘월: 물건은 다섯 판각마다 바뀐다
export const STOCK_T = 300, REFRESH = 400;
export function stock(g, makeItem, off = 0) {
  const h = g.hero, r = g.rng, lv = Math.max(1, h.lv), L = [], c = (x) => Math.round(x * (1 - off)); const pick = (a) => a[Math.floor(r() * a.length)];
  const own = g.sectSkills(), books = Object.keys(SKILLS).filter((k) => (h.skills[k] || 0) < MAXSK && (h.skills[k] || !SKILLS[k].sect)); const mine = own.filter((k) => h.skills[k] && h.skills[k] < MAXSK); const seen = new Set(); const addB = (id) => { if (id && !seen.has(id)) { seen.add(id); L.push({ k: 'book', id, c: c(1200 + (h.skills[id] || 0) * 900) }); } }; addB(pick(mine)); addB(pick(books)); const open = Object.keys(SKILLS).filter((k) => !h.skills[k] && SKILLS[k].sect !== h.sect && h.canArt(k)); addB(open.length && r() < 0.7 ? pick(open) : r() < 0.35 ? pick(Object.keys(SKILLS).filter((k) => (h.skills[k] || 0) < MAXSK && SKILLS[k].sect && SKILLS[k].sect !== 'tower' && SKILLS[k].tier < 3 && !own.includes(k))) : pick(books));
  const gear = (slot, o) => { const i = makeItem(lv, r, { slot, min: 2, luck: 0.16, ...o }); L.push({ k: 'gear', item: i, c: c((160 + lv * 60) * (1 + i.q * 1.1)) }); }; gear('weapon', { type: g.weapon }); gear('weapon', { type: pick(Object.keys(WEAPONS)) }); gear('armor'); gear(pick(['helm', 'boots'])); gear('neck'); gear('ring');
  const E = ELIXIRS.slice().sort(() => r() - 0.5); for (const e of E.slice(0, 3)) L.push({ k: 'pill', id: e.id, c: c(700 + (g.fates.pills || 0) * 260) }); for (let i = 0; i < 3; i++) { const k = randGem(r, lv + 12); L.push({ k: 'gem', id: k, c: c(500 * 2.4 ** (+k.split(':')[1] - 1)) }); } L.push({ k: 'stone', n: 5, c: c(900) }); return L; }
export function buy(g, x) { const h = g.hero; if (!x || x.sold || h.gold < x.c) return false; h.gold -= x.c; x.sold = 1; if (x.k === 'book') h.learn(x.id); else if (x.k === 'gear') h.loot(x.item, true); else if (x.k === 'pill') { g.fates.pills = (g.fates.pills || 0) + 1; h.drink(ELIXIRS.find((e) => e.id === x.id), g.rng); } else if (x.k === 'gem') addGem(h, x.id); else h.stones += x.n; return true; }
