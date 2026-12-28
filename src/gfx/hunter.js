// 현세계의 주인공: 강호 모델에서 머리와 머리카락만 떼어 헌터 복장 몸에 얹는다.
// 두 세계의 얼굴이 언제나 같고, 얼굴 모델이 바뀌어도 따로 다시 만들 것이 없다.
import { scalp, hair } from './hair.js';
const HEAD = 5, NECK = 4;
/** 이어진 조각마다 머리뼈에 얼마나 매였는지 보고, 머리에 속한 조각의 점을 고른다 */
export function headVerts(a) {
  const n = a.pos.length / 3, up = new Int32Array(n).map((_, i) => i), find = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }, join = (x, y) => { x = find(x); y = find(y); if (x !== y) up[y] = x; };
  const at = new Map(); for (let i = 0; i < n; i++) { const k = `${Math.round(a.pos[i * 3] * 2000)},${Math.round(a.pos[i * 3 + 1] * 2000)},${Math.round(a.pos[i * 3 + 2] * 2000)}`, o = at.get(k); if (o === undefined) at.set(k, i); else join(o, i); }
  for (let i = 0; i < a.idx.length; i += 3) { join(a.idx[i], a.idx[i + 1]); join(a.idx[i], a.idx[i + 2]); }
  const part = new Map(); for (let i = 0; i < n; i++) { const r = find(i); let p = part.get(r); if (!p) part.set(r, p = { n: 0, w: 0, lo: 9 }); p.n++; p.lo = Math.min(p.lo, a.pos[i * 3 + 1]); for (let j = 0; j < 4; j++) { const b = a.si[i * 4 + j]; if (b === HEAD || b === NECK) p.w += a.sw[i * 4 + j] / 255; } }
  const keep = new Uint8Array(n); for (let i = 0; i < n; i++) { const p = part.get(find(i)); keep[i] = p.w / p.n > 0.3 ? 1 : 0; } return keep;
}
/** 강호 모델에서 얼굴만 현세 얼굴(f_*)로 바꾼 머리. 옛 머리카락은 두상의 크기를 재는 데만 쓴다 */
function reface(B, keep, F) {
  const old = scalp(B, keep), n = keep.length, m = F.a.pos.length / 3, a = {}; for (const [k, s] of [['pos', 3], ['nor', 4], ['col', 4]]) { a[k] = new B[k].constructor((n + m) * s); a[k].set(B[k]); a[k].set(F.a[k], n * s); }
  for (const k of ['si', 'sw']) { a[k] = new Uint8Array((n + m) * 4); a[k].set(B[k]); for (let i = 0; i < m; i++) a[k][(n + i) * 4] = k === 'si' ? HEAD : 255; }
  a.idx = new Uint32Array(B.idx.length + F.a.idx.length); a.idx.set(B.idx); for (let i = 0; i < F.a.idx.length; i++) a.idx[B.idx.length + i] = F.a.idx[i] + n;
  const all = new Uint8Array(n + m).fill(1, n), face = all.slice(); for (let i = 0; i < n; i++) all[i] = keep[i] && !old[i] ? 1 : 0; return [a, all, face];
}
/** 몸과 머리를 한 모델로 묶는다. ac = 문파의 빛깔 0xrrggbb, short = 현세의 짧은 머리, face = 현세 얼굴(없으면 강호 얼굴) */
export function compose(body, base, ac, short, face) {
  const A = body.a; let B = base.a, keep = headVerts(B), wig = null; const flesh = face?.head.skin ?? skinOf(B, keep.length);
  if (short) { let f; if (face) [B, keep, f] = reface(B, keep, face); else f = scalp(B, keep); wig = hair(B, keep, f, face?.head.hair); keep = f.map((k, i) => (k && (B.pos[i * 3 + 1] > 1.515 || B.pos[i * 3 + 2] > 0.02) ? 1 : 0)); /* 옷깃에 묻히는 뒷목은 뺀다 */ }
  const map = new Int32Array(keep.length).fill(-1), nb = A.pos.length / 3, nw = wig ? wig.pos.length / 3 : 0; let m = 0; for (let i = 0; i < keep.length; i++) if (keep[i]) map[i] = nb + m++;
  const tri = []; for (let i = 0; i < B.idx.length; i += 3) if (map[B.idx[i]] >= 0 && map[B.idx[i + 1]] >= 0 && map[B.idx[i + 2]] >= 0) tri.push(map[B.idx[i]], map[B.idx[i + 1]], map[B.idx[i + 2]]);
  const a = {}; for (const [k, s] of [['pos', 3], ['nor', 4], ['col', 4], ['si', 4], ['sw', 4]]) { const o = a[k] = new A[k].constructor((nb + m + nw) * s); o.set(A[k]); for (let i = 0; i < keep.length; i++) if (keep[i]) for (let j = 0; j < s; j++) o[map[i] * s + j] = B[k][i * s + j]; }
  if (wig) { const o = nb + m; a.pos.set(wig.pos, o * 3); a.nor.set(wig.nor, o * 4); a.col.set(wig.col, o * 4); for (let i = 0; i < nw; i++) for (let j = 0; j < 4; j++) { const f = wig.from[i]; a.si[(o + i) * 4 + j] = f < 0 ? HEAD : B.si[f * 4 + j]; a.sw[(o + i) * 4 + j] = f < 0 ? (j ? 0 : 255) : B.sw[f * 4 + j]; } for (const i of wig.idx) tri.push(o + i); }
  const I = nb + m + nw > 65535 ? Uint32Array : Uint16Array; a.idx = new I(A.idx.length + tri.length); a.idx.set(A.idx); a.idx.set(tri, A.idx.length); paint(a.col, nb, ac, skinOf(A, nb), flesh); return { head: { ...body.head }, a }; }
/** 자줏빛 표식(빨강과 파랑만 있는 색)이 섞인 만큼 문파의 빛깔로 바꾸고, 살빛은 얼굴과 같은 빛으로 */
function paint(c, n, ac, from, to) { const T = [ac >> 16 & 255, ac >> 8 & 255, ac & 255], M = [1, 0, 1]; for (let i = 0; i < n; i++) { const o = i * 4, k = (Math.min(c[o], c[o + 2]) - c[o + 1]) / 255; if (k > 0.05) for (let j = 0; j < 3; j++) c[o + j] = Math.max(0, Math.min(255, c[o + j] + k * (T[j] - 255 * M[j]))); else if (from && to && Math.abs(c[o] - from[0]) < 5 && Math.abs(c[o + 1] - from[1]) < 5 && Math.abs(c[o + 2] - from[2]) < 5) for (let j = 0; j < 3; j++) c[o + j] = to[j]; } }
/** 손의 색 = 살빛 (무기를 쥔 모델도 있어 가장 흔한 빛을 고른다) */
function skinOf(a, n) { const m = new Map(); for (let i = 0; i < n; i++) if ((a.si[i * 4] === 9 || a.si[i * 4] === 13) && a.sw[i * 4] > 200) { const r = a.col[i * 4], g = a.col[i * 4 + 1], b = a.col[i * 4 + 2]; if (r < 150 || r < g + 12 || g < b) continue; const k = r << 16 | g << 8 | b; m.set(k, (m.get(k) || 0) + 1); } let k = null, x = 0; for (const [c, v] of m) if (v > x) { x = v; k = c; } return k === null ? null : [k >> 16 & 255, k >> 8 & 255, k & 255]; }
