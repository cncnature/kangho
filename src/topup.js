// 돈 보충: 정해 둔 계정에만 보이는 단추. 강호의 엽전과 현세의 돈을 채운다.
// 저장소가 공개라 아이디를 적지 않고 지문만 둔다. 저장이 기기에 있는 게임이라 이것은 편의일 뿐 보안 장치가 아니다.
import { cleanId } from './cloud.js';
export const TOPKEY = '2f8d2d44c38b84cb2212e31edd816585a8ddfdf75ebcba8ff1e279382d2eaf77';
export const CAP = 1e13, FILL = { gold: [1e6, 1e8, 1e10], won: [1e4, 1e7, 1e9] };
const enc = new TextEncoder();
/** 아이디의 지문. 일부러 느리게 만든다 */
export async function printOf(id, n = 1e6) { const k = await crypto.subtle.importKey('raw', enc.encode(cleanId(id)), 'PBKDF2', false, ['deriveBits']), b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('ssangcheon:topup'), iterations: n }, k, 256); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
/** 로그인한 계정이 보충할 수 있는지 한 번만 따져 cloud.me.fill 에 적어 둔다 */
export async function checkFill(cloud, key = TOPKEY) { const me = cloud.me; if (!me || me.fill === key || me.fill === '') return canFill(cloud, key); const ok = await printOf(me.id) === key; if (cloud.me !== me) return false; me.fill = ok ? key : ''; cloud.keep(); return ok; }
export const canFill = (cloud, key = TOPKEY) => !!cloud?.me && cloud.me.fill === key;
/** 채운다. kind: gold 는 엽전(냥), won 은 현세의 돈(만 원) */
export function fill(g, kind, i) { const v = FILL[kind]?.[i]; if (!v) return 0; const o = kind === 'gold' ? g.hero : g.tower, was = o[kind], now = Math.max(was, Math.min(CAP, was + v)); o[kind] = now; return now - was; }
