// 문파의 영단: 무림대회의 상. 네 등급이 있고, 같은 단약은 먹을수록 약효가 줄며, 제 문파의 단약은 더 잘 듣는다
import { SECTS } from './sects.js';
export const GRADE = [null, ['하품', '#b8c0a8'], ['중품', '#6ac0ff'], ['상품', '#c98aff'], ['극품', '#ffb52e']];
const P = (n, s, g, f, d, o) => ({ n, s, g, f, d, ...o });
export const PILLS = {
  sorim4: P('대환단', 'sorim', 4, { hp: 0.16, mp: 0.12, atk: 0.10 }, '소림이 천 년을 지킨 으뜸 영단. 백 년 묵은 약재 백 가지를 백 일 달인다.'), sorim3: P('소환단', 'sorim', 3, { hp: 0.09, atk: 0.06 }, '대환단을 만들고 남은 약재로 빚는다. 남은 것조차 보물이다.'), sorim2: P('요상단', 'sorim', 2, { hp: 0.05, regen: 0.003 }, '안쪽 상처를 다스리는 약.'), sorim1: P('금창 연고환', 'sorim', 1, { hp: 0.035 }, '바르던 약을 굳혀 삼키게 만든 것.'),
  mudang4: P('태청신단', 'mudang', 4, { mp: 0.20, cdr: 0.04, atk: 0.09 }, '맑음이 지극하여 삼키면 구름 냄새가 난다.'), mudang3: P('자소단', 'mudang', 3, { mp: 0.12, guard: 0.02 }, '자소궁의 새벽 이슬로 빚는다.'), mudang2: P('청심단', 'mudang', 2, { mp: 0.07, cdr: 0.012 }, '마음이 가라앉아 무공이 고르게 나간다.'),
  hwasan4: P('자하신단', 'hwasan', 4, { atk: 0.15, crit: 0.04 }, '노을 한 겹을 삼키는 듯한 화산의 비전.'), hwasan3: P('매화신단', 'hwasan', 3, { atk: 0.09, crit: 0.02 }, '스물네 번 핀 매화의 심지만 모았다.'), hwasan2: P('화산 자소단', 'hwasan', 2, { atk: 0.05 }, '이름은 무당과 같고 맛은 전혀 다르다. 서로 원조라 한다.'),
  gaebang4: P('취구환', 'gaebang', 4, { hp: 0.14, atk: 0.08, bowl: 0.12 }, '아홉 번 빌어 온 약재를 술에 아홉 번 재웠다.'), gaebang3: P('취선단', 'gaebang', 3, { hp: 0.08, haste: 0.03 }, '신선도 취한다는 개방의 술 알약.'), gaebang1: P('막걸리 환', 'gaebang', 1, { bowl: 0.04 }, '알딸딸하고 배부르다.'),
  dangga4: P('천독단', 'dangga', 4, { atk: 0.20, critd: 0.12, hp: -0.06 }, '천 가지 독이 서로를 묶어 약이 된 것.', { bad: 1 }), dangga3: P('멸독정고단', 'dangga', 3, { hp: 0.06, guard: 0.02 }, '몸에 쌓인 단약의 독을 모두 씻는다. 먹으면 이제까지의 부작용이 사라진다.', { clean: 1 }), dangga1: P('해독환', 'dangga', 1, { guard: 0.008 }, '당가의 아이들이 간식 전에 먹는 것.'),
  nokrim4: P('거령신단', 'nokrim', 4, { hp: 0.24, atk: 0.09, move: -0.02 }, '산을 떠멘 거인의 힘. 걸음이 조금 무거워진다.', { bad: 1 }), nokrim3: P('폭혈단', 'nokrim', 3, { atk: 0.13, haste: 0.04, hp: -0.06 }, '피가 끓어 힘이 솟는다. 끓은 만큼 준다.', { bad: 1 }), nokrim1: P('솔잎단', 'nokrim', 1, { hp: 0.02, move: 0.006 }, '산채의 아침밥.'),
  magyo4: P('천마신단', 'magyo', 4, { atk: 0.20, critd: 0.15, mp: 0.08, guard: -0.02 }, '천마의 자리를 잇는 자만 먹던 검은 단약.', { bad: 1 }), magyo3: P('광마단', 'magyo', 3, { atk: 0.12, haste: 0.05, def: -0.08 }, '아픔을 잊는다. 피하는 법도 잊는다.', { bad: 1 }), magyo2: P('마원단', 'magyo', 2, { mp: 0.05, atk: 0.04, regen: -0.0015 }, '마기의 씨앗을 빚은 것.', { bad: 1 }),
  hyeolgyo4: P('혈마단', 'hyeolgyo', 4, { leech: 0.02, atk: 0.14, hp: -0.05 }, '한 방울이 천 방울을 부른다.', { bad: 1 }), hyeolgyo3: P('흑혈단', 'hyeolgyo', 3, { leech: 0.012, atk: 0.06, mpr: -0.04 }, '검게 굳은 피. 벤 자리마다 힘이 돌아온다.', { bad: 1 }),
  gollyun4: P('운룡신단', 'gollyun', 4, { move: 0.05, mp: 0.12, atk: 0.09 }, '구름 속 용의 여의주를 닮았다.'), gollyun3: P('만년설삼환', 'gollyun', 3, { hp: 0.09, mp: 0.06 }, '눈 속에서 만 년을 잔 삼.'),
  ami4: P('금정보리단', 'ami', 4, { hp: 0.16, regen: 0.008, mp: 0.08 }, '금정의 저녁빛을 백팔 일 쬐었다.'), ami3: P('옥로환', 'ami', 3, { hp: 0.07, regen: 0.004 }, '연잎에 구른 첫 이슬.'), ami1: P('양생환', 'ami', 1, { hp: 0.02, mp: 0.02 }, '의녀들이 품에 넣고 다니는 약.'),
  jeomchang4: P('사일신단', 'jeomchang', 4, { haste: 0.07, atk: 0.12 }, '한낮의 해를 똑바로 보고 삼켜야 한다.'), jeomchang2: P('양화단', 'jeomchang', 2, { haste: 0.02, atk: 0.03 }, '속이 따뜻해진다.'),
  jongnam4: P('종남진원단', 'jongnam', 4, { atk: 0.13, def: 0.15, hp: 0.06 }, '검총의 쇳물을 서른여섯 번 걸렀다.'), jongnam2: P('태을환', 'jongnam', 2, { def: 0.06, atk: 0.02 }, '무겁고 쓰고 오래간다.'),
  gongdong4: P('칠상보원단', 'gongdong', 4, { atk: 0.14, hp: 0.08, crit: 0.02 }, '일곱 상처를 일곱 힘으로 바꾼다.'), gongdong2: P('강골환', 'gongdong', 2, { hp: 0.04, def: 0.04 }, '뼈가 단단해지는 소리가 들린다.'),
  cheongseong4: P('청명무영단', 'cheongseong', 4, { critd: 0.22, crit: 0.03, move: 0.03 }, '삼키면 그림자가 옅어진다.'), cheongseong2: P('벽곡단', 'cheongseong', 2, { critd: 0.07, mp: 0.02 }, '한 알로 사흘을 숨어 지낸다.'),
  hyeongsan4: P('천음신단', 'hyeongsan', 4, { area: 0.06, mpr: 0.15, mp: 0.08 }, '귀에 대면 아주 먼 가락이 들린다.'), hyeongsan2: P('회음환', 'hyeongsan', 2, { area: 0.015, mpr: 0.05 }, '목소리가 맑아진다.'),
  haenam4: P('해룡단', 'haenam', 4, { atk: 0.10, hp: 0.10, rageGain: 0.12 }, '먼바다 용이 뱉어 놓고 간 구슬.'), haenam2: P('흑진주환', 'haenam', 2, { hp: 0.03, rageGain: 0.04 }, '바다 냄새가 난다.'),
  jeonjin4: P('구전금단', 'jeonjin', 4, { mp: 0.16, cdr: 0.05, hp: 0.08 }, '아홉 번 뒤집어 빛이 된 금.'), jeonjin3: P('칠성단', 'jeonjin', 3, { mp: 0.08, cdr: 0.02 }, '일곱 별의 자리에 하나씩 놓고 빚는다.') };
export const FADE = 0.6, OWN = 1.3;
/** 다음 한 알의 약효 배수 */
export const potency = (h, id) => FADE ** (h.eaten[id] || 0) * (PILLS[id].s === h.sect ? OWN : 1);
/** 지금 먹으면 얻는 것. 부작용은 줄지 않는다 */
export const yieldOf = (h, id) => { const k = potency(h, id), o = {}; for (const [n, v] of Object.entries(PILLS[id].f)) o[n] = +(v * (v < 0 ? 1 : k)).toFixed(5); return o; };
export const addPill = (h, id, n = 1) => { h.pills[id] = (h.pills[id] || 0) + n; };
export function eat(h, id) {
  if (!h.pills[id]) return null; const f = yieldOf(h, id); if (--h.pills[id] <= 0) delete h.pills[id]; h.eaten[id] = (h.eaten[id] || 0) + 1; if (PILLS[id].clean) { for (const k in h.taint) f[k] = (f[k] || 0) - h.taint[k]; h.taint = {}; } for (const k in f) if (f[k] < 0) h.taint[k] = (h.taint[k] || 0) + f[k]; h.drink({ f }); return f; }
/** 우승 상: 제 문파의 것 하나와 꺾은 문파의 것. 그 등급이 없는 문파는 다른 문파의 것으로 채운다 */
export function prizes(sect, grade, beaten, rng) { const of = (s) => Object.keys(PILLS).find((k) => PILLS[k].s === s && PILLS[k].g === grade), o = [sect, ...beaten.slice().reverse()].map(of).filter(Boolean), all = Object.keys(PILLS).filter((k) => PILLS[k].g === grade); while (o.length < 3) o.push(all[Math.floor(rng() * all.length)]); const s = [...new Set(o)]; while (s.length < 3) { const x = all[Math.floor(rng() * all.length)]; if (!s.includes(x)) s.push(x); } return s.slice(0, 3); }
export const pillName = (id) => `${SECTS[PILLS[id].s].n} ${PILLS[id].n}`;
