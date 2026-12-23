// 동냥 그릇: 쓰러뜨린 적의 기운이 고이고, 셋을 섞으면 잡탕무공이 된다.
// 순서는 상관없고 무엇을 몇 개 넣었는지로 결정되므로 모두 35가지다.
import { ELEM, ELEMS } from './data.js';
export const SIZE = 3, NEED = 6; // 같은 기운의 적 6명마다 한 숟갈
const SHAPE = { fist: ['파산권', 'burst'], blade: ['백검난무', 'swords'], venom: ['만독진', 'cloud'], fire: ['염왕무', 'pillars'], yin: ['귀곡성', 'vortex'] };
const TRIO = ['이름 없는 찌개', '장터 비빔밥', '남은 반찬 모둠', '객잔 꿀꿀이죽', '제삿밥 볶음', '새벽 해장국', '도깨비 전골', '개밥그릇 만찬', '나그네 주먹밥', '스승의 안주'];
export const key = (a) => [...a].sort((x, y) => ELEMS.indexOf(x) - ELEMS.indexOf(y)).join('+');
export const ALL = (() => { const o = []; for (let i = 0; i < 5; i++) for (let j = i; j < 5; j++) for (let k = j; k < 5; k++) o.push([ELEMS[i], ELEMS[j], ELEMS[k]]); return o; })();
const trios = ALL.filter((a) => new Set(a).size === 3).map(key);
/** 기운 셋 → 무공 하나 */
export function cook(a) {
  const n = {}; for (const e of a) n[e] = (n[e] || 0) + 1; const s = Object.entries(n).sort((x, y) => y[1] - x[1]);
  if (s.length === 1) { const e = s[0][0]; return { id: key(a), name: `순정 ${SHAPE[e][0]}`, parts: [{ e, shape: SHAPE[e][1], mul: 9, size: 1.45 }], status: [e], pure: true, desc: `${ELEM[e].k}만 세 숟갈. 가장 세고 넓다.` }; }
  if (s.length === 2) { const [e, o] = [s[0][0], s[1][0]]; return { id: key(a), name: `${ELEM[o].adj} ${SHAPE[e][0]}`, parts: [{ e, shape: SHAPE[e][1], mul: 6.2, size: 1.1 }], status: [e, o], desc: `${ELEM[e].k} 두 숟갈에 ${ELEM[o].k} 한 숟갈. ${STATUS[o]}` }; }
  return { id: key(a), name: `잡탕 「${TRIO[trios.indexOf(key(a))]}」`, parts: a.map((e) => ({ e, shape: SHAPE[e][1], mul: 2.7, size: 0.85 })), status: a.slice(), desc: '서로 다른 세 가지가 한꺼번에 터진다.' };
}
export const STATUS = { fist: '맞은 적이 멀리 날아간다.', blade: '상처를 한 번 더 벤다.', venom: '중독되어 서서히 녹는다.', fire: '불이 붙어 타오른다.', yin: '얼어붙어 움직이지 못한다.' };
export class Bowl {
  constructor() { this.slots = []; this.count = {}; this.known = new Set(); }
  /** 적 하나를 쓰러뜨렸을 때. 숟갈이 고이면 그 기운을 돌려준다 */
  feed(e, amount = 1) { this.count[e] = (this.count[e] || 0) + amount; if (this.count[e] < NEED) return null; this.count[e] -= NEED; this.slots.push(e); if (this.slots.length > SIZE) this.slots.shift(); return e; }
  get full() { return this.slots.length === SIZE; }
  use() { if (!this.full) return null; const r = cook(this.slots); r.fresh = !this.known.has(r.id); this.known.add(r.id); this.slots = []; return r; }
}
