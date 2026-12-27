// 현세의 인연과 서울의 하루. 세 사람(홍이연, 단아람, 서하은)과 가까워지는 이야기, 날마다 고르는 도시의 사건.
// 모두 서른 안팎의 어른이고, 이름과 말은 새로 지었다. 저장은 g.tower.bond 와 g.tower.city 안에 있다.
import { TRADE, HEROINE, join, ROSTER } from './guild.js'; import { DATES, CITY } from './more/seoul.js';
export { DATES, CITY };
export const loveFresh = () => ({ bond: { guide: 0, maker: 0, lab: 0 }, date: { guide: 0, maker: 0, lab: 0 }, gift: null, city: null, vow: null, flags: {} });
/** 좋아하는 것, 가까워지면 얻는 힘 */
export const LADY = {
  guide: { n: '홍이연', t: '헌터 협회 조사관', like: ['tea', 'incense'], b: { atk: 0.05, crit: 0.02 }, d: '공격력 +5%, 치명타 +2%', about: '서류보다 현장이 편하고, 거짓말을 못 하고, 우산을 자주 잃어버린다.' },
  maker: { n: '단아람', t: '헌터 장비 공방', like: ['sword', 'herb'], b: { def: 0.1, hp: 0.05 }, d: '방어 +10%, 체력 +5%', about: '못 고치는 것이 없고, 끼니를 자주 거르고, 칭찬을 들으면 망치 소리가 커진다.' },
  lab: { n: '서하은', t: '마정석 연구원', like: ['porcelain', 'paper'], b: { cdr: 0.04, mpr: 0.2 }, d: '재사용 시간 -4%, 내공 회복 +20%', about: '질문이 많고, 커피를 늘 식히고, 궁금하면 문 안쪽까지 따라온다.' } };
export const STEP = [0, 10, 25, 45, 70, 100], NAMES = ['아는 사이', '말이 통하는 사이', '믿는 사이', '등을 맡긴 사이', '마음에 둔 사이', '함께 돌아갈 사이'];
/** 이야기 하나마다 필요한 탑의 층 */
const GATE = [3, 10, 25, 50, 100, 200];
export const heart = (g, k) => STEP.findLastIndex((v) => g.tower.bond[k] >= v);
const top = (g) => Math.max(g.tower.top, g.tower.best || 0);
/** 다음 이야기와, 아직 못 보면 그 까닭 */
export function nextDate(g, k) { const i = g.tower.date[k]; if (i >= DATES[k].length) return null; const need = STEP[i], why = top(g) < GATE[i] ? `탑 ${GATE[i]}층을 깨면` : g.tower.bond[k] < need ? `마음이 ${need}이 되면` : null; return { i, ...DATES[k][i], why }; }
/** 고른 답 하나를 치른다 */
export function settle(g, o) { const T = g.tower, out = []; for (const [k, v] of Object.entries(o.f || {})) { if (k in T.bond) { T.bond[k] = Math.max(0, Math.min(100, T.bond[k] + v)); out.push(`${LADY[k].n}의 마음 ${v > 0 ? '+' : ''}${v}`); } else if (k === 'won') { T.won = Math.max(0, T.won + v); out.push(`${v > 0 ? '+' : ''}${v}만 원`); } else if (k === 'ms') { T.ms = Math.max(0, T.ms + v); out.push(`마정석 ${v > 0 ? '+' : ''}${v}`); } else if (k === 'fame') { if (T.own) { T.own.fame += v; out.push(`명성 +${v}`); } } else if (k === 'stone') { g.hero.stones += v; out.push(`강화석 +${v}`); } else if (k === 'pt') { T.extra += v; out.push(`능력치 +${v}`); } else if (k === 'potion') { g.hero.potions += v; out.push(`금창약 +${v}`); } else if (k === 'flag') T.flags[v] = 1; } g.fit(); return out; }
export function endDate(g, k, i, c) { const T = g.tower, D = DATES[k][i]; if (T.date[k] !== i) return null; T.date[k]++; const o = D.opts[c], out = settle(g, o); if (D.join && T.own) { const id = HEROINE[k]; if (join(g, id)) out.push(`${ROSTER[id].n}이(가) 길드에 들어왔습니다`); else (T.own.wait ??= []).push(id); } if (D.vow && o.vow) T.vow = k; g.fit(); return { say: o.say, out }; }
/** 길드를 세우기 전에 이미 셋째 이야기를 본 사람은 길드를 세울 때 들어온다 */
export function welcome(g) { const l = []; for (const k in HEROINE) if (g.tower.date[k] > 2 && !g.tower.own.men[HEROINE[k]] && join(g, HEROINE[k])) l.push(k); return l; }
/** 하루 한 번 특산품을 선물한다 */
export function gift(g, k, id, now) { const T = g.tower; if (T.gift?.d !== now) T.gift = { d: now, k: {} }; if (T.gift.k[k] || !T.cargo[id]) return 0; if (!--T.cargo[id]) delete T.cargo[id]; T.gift.k[k] = 1; const v = (LADY[k].like.includes(id) ? 8 : 3) + Math.min(3, TRADE[id][4]); T.bond[k] = Math.min(100, T.bond[k] + v); return v; }
export const gifted = (g, k, now) => g.tower.gift?.d === now && !!g.tower.gift.k[k];
export function loveBuff(g) { const o = {}, T = g.tower; for (const k in LADY) { const h = heart(g, k) / 5; if (h) for (const b in LADY[k].b) o[b] = (o[b] || 0) + LADY[k].b[b] * h; } if (T.vow) { o.atk = (o.atk || 0) + 0.05; o.hp = (o.hp || 0) + 0.05; } return o; }
// ── 도시의 사건: 하루에 둘
export const CITYN = 2;
export function cityOf(g, now) { const T = g.tower; if (T.city?.d !== now) T.city = { d: now, n: 0, old: (T.city?.old || []).slice(-10) }; const c = T.city; if (c.n >= CITYN) return null; if (c.id === undefined) { const l = CITY.map((_, i) => i).filter((i) => !c.old.includes(i) && top(g) >= (CITY[i].gate || 0) && (!CITY[i].own || T.own)); if (!l.length) return null; c.id = l[Math.floor(g.rng() * l.length)]; } return { i: c.id, ...CITY[c.id] }; }
export function endCity(g, c) { const T = g.tower, e = CITY[T.city?.id], o = e?.opts[c]; if (!o) return null; if (o.f?.won < 0 && T.won < -o.f.won) return null; const lose = o.risk && g.rng() < o.risk, out = settle(g, lose ? { f: o.bad } : o); T.city.old.push(T.city.id); T.city.n++; delete T.city.id; return { say: lose ? o.badSay : o.say, out }; }
