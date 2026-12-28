// 시크릿 카드: 남자 주인공의 이야기에서 두목을 꺾거나 이계상점에서 봉투를 사면 한 면씩 열린다. 저장은 g.tower.cards 안에 있다
import { SECRET } from './more/secret.js';
export { SECRET };
export const FACES = ['쉬는 날', '숨긴 이야기', '부치지 못한 편지'], FULL = 3, SEALED = 5000; // 카드 한 장의 세 면, 봉투 값(만 원)
/** 카드 그림이 있는 사람. 없으면 초상을 쓴다 */
export const DRAWN = new Set(['baekgol', 'captain', 'elodie', 'guide', 'gumiho', 'healer', 'heukgyo', 'inn', 'jeokryeon', 'jeokwol', 'jinryeong', 'lab', 'luiza', 'maddie', 'maker', 'merchant', 'mukryeon', 'naila', 'rin', 's_ami', 's_cheongseong', 's_dangga', 's_gaebang', 's_gollyun', 's_gongdong', 's_haenam', 's_hwasan', 's_hyeolgyo', 's_hyeongsan', 's_jeomchang', 's_jeonjin', 's_jongnam', 's_magyo', 's_mudang', 's_nokrim', 's_sorim', 'saran', 'seolha', 'sigrun', 'smith', 'yahui', 'yeonhwa']);
export const cardIds = Object.keys(SECRET);
export const faceOf = (g, id) => g.tower.cards?.[id] || 0;
export const facesOf = (g) => cardIds.reduce((s, id) => s + faceOf(g, id), 0), doneOf = (g) => cardIds.filter((id) => faceOf(g, id) >= FULL).length;
export const canCard = (g) => !!g.man && doneOf(g) < cardIds.length;
/** 한 면을 연다. 모르는 사람이 먼저 나오기 쉽다 */
export function openCard(g, r = g.rng) { if (!canCard(g)) return null; const l = cardIds.filter((id) => faceOf(g, id) < FULL).flatMap((id) => (faceOf(g, id) ? [id] : [id, id])), id = l[Math.floor(r() * l.length)], T = g.tower; (T.cards ??= {})[id] = faceOf(g, id) + 1; (T.fresh ??= []).push(id); T.fresh = T.fresh.slice(-60); g.fit(); return { id, face: T.cards[id] }; }
export function buyCard(g) { if (!canCard(g) || g.tower.won < SEALED) return null; g.tower.won -= SEALED; return openCard(g); }
/** 세 면을 다 읽은 사람마다 힘이 조금씩 된다 */
export const secretBuff = (g) => { const n = g.man ? doneOf(g) : 0; return n ? { atk: 0.004 * n, hp: 0.004 * n } : {}; };
