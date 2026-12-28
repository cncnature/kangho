// 현세 남자 주인공의 머리: 강호의 긴 머리와 관을 걷어 내고, 맨머리 위에 짧은 요즘 머리를 한 올 묶음씩 심는다.
const C = [0, 1.70, 0.045], D = Math.PI / 180, AZ = 72, EL = 36;
/** 머리에 속한 조각 가운데 가장 큰 것이 얼굴과 두피다. 나머지는 머리카락과 장식 */
export function scalp(a, keep) {
  const n = keep.length, up = new Int32Array(n).map((_, i) => i), find = (i) => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; }, join = (x, y) => { x = find(x); y = find(y); if (x !== y) up[y] = x; };
  const at = new Map(); for (let i = 0; i < n; i++) if (keep[i]) { const k = `${Math.round(a.pos[i * 3] * 2000)},${Math.round(a.pos[i * 3 + 1] * 2000)},${Math.round(a.pos[i * 3 + 2] * 2000)}`, o = at.get(k); if (o === undefined) at.set(k, i); else join(o, i); }
  for (let i = 0; i < a.idx.length; i += 3) if (keep[a.idx[i]]) { join(a.idx[i], a.idx[i + 1]); join(a.idx[i], a.idx[i + 2]); }
  const size = new Map(); for (let i = 0; i < n; i++) if (keep[i]) { const r = find(i); size.set(r, (size.get(r) || 0) + 1); }
  let top = -1, big = 0; for (const [r, s] of size) if (s > big) { big = s; top = r; }
  return keep.map((k, i) => (k && find(i) === top ? 1 : 0));
}
/** 옛 머리카락 가운데 가장 흔한 빛. 얇은 금속 장식은 묶음이 작아 섞이지 않는다 */
function tone(a, keep, face) { const c = [0, 0, 0]; let n = 0; for (let i = 0; i < keep.length; i++) if (keep[i] && !face[i] && a.pos[i * 3 + 1] < 1.80 && a.pos[i * 3 + 1] > 1.60) { n++; for (let j = 0; j < 3; j++) c[j] += a.col[i * 4 + j]; } return n ? c.map((v) => v / n) : [40, 34, 30]; }
const smooth = (t) => t * t * (3 - 2 * t), noise = (s) => () => { s = s * 16807 % 2147483647; return s / 2147483647; };
/** 이마, 구레나룻, 귀 위, 뒷목을 잇는 머리선의 높이 (정면 0도, 뒤통수 180도) */
const LINE = [[0, 1.768], [22, 1.766], [40, 1.753], [52, 1.742], [64, 1.728], [72, 1.695], [80, 1.678], [86, 1.688], [92, 1.714], [106, 1.714], [114, 1.690], [124, 1.655], [145, 1.630], [180, 1.624]];
const line = (az) => { az = Math.abs(az); for (let i = 1; i < LINE.length; i++) if (az <= LINE[i][0]) { const [a, y] = LINE[i - 1], [b, z] = LINE[i]; return y + (z - y) * smooth((az - a) / (b - a)); } return 1.624; };
/** 짧은 머리 한 벌. from = 같은 뼈에 매일 두피의 점(목을 돌려도 살이 머리카락을 뚫지 않는다). style: part(가르마), dandy(내린 앞머리) */
export function hair(a, keep, face, style) {
  // 두상: 방향마다 가운데에서 살갗까지의 거리
  const R = new Float32Array(AZ * EL), W = new Int32Array(AZ * EL).fill(-1), ix = (u, v) => ((u % AZ) + AZ) % AZ + Math.max(0, Math.min(EL - 1, v)) * AZ;
  for (let i = 0; i < keep.length; i++) { if (!keep[i]) continue; const x = a.pos[i * 3], y = a.pos[i * 3 + 1] - C[1], z = a.pos[i * 3 + 2] - C[2], r = Math.hypot(x, y, z); if (r > 0.135 || y < -0.10 || (Math.abs(x) > 0.086 && y < 0.02 && y > -0.07 && z > -0.045)) continue; if (!face[i] && (y > 0.113 || z < -0.112)) continue; const k = ix(Math.floor((Math.atan2(x, z) / D + 180) / 5), Math.floor((Math.asin(y / r) / D + 90) / 5)); if (r > R[k]) { R[k] = r; W[k] = i; } }
  for (let n = 0; n < 4; n++) { const S = R.slice(); for (let v = 0; v < EL; v++) for (let u = 0; u < AZ; u++) if (!S[ix(u, v)]) { let s = 0, c = 0; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const o = ix(u + p, v + q), r = S[o]; if (r) { s += r; c++; W[ix(u, v)] = W[o]; } } if (c) R[ix(u, v)] = s / c; } }
  for (let n = 0; n < 2; n++) { const S = R.slice(); for (let v = 0; v < EL; v++) for (let u = 0; u < AZ; u++) { let s = 0, c = 0; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const r = S[ix(u + p, v + q)]; if (r) { s += r; c++; } } if (c) R[ix(u, v)] = s / c; } }
  const rad = (d) => { const l = Math.hypot(...d) || 1, u = (Math.atan2(d[0], d[2]) / D + 180) / 5 - 0.5, v = (Math.asin(d[1] / l) / D + 90) / 5 - 0.5, U = Math.floor(u), V = Math.floor(v), f = u - U, g = v - V; return ((R[ix(U, V)] || 0.1) * (1 - f) + (R[ix(U + 1, V)] || 0.1) * f) * (1 - g) + ((R[ix(U, V + 1)] || 0.1) * (1 - f) + (R[ix(U + 1, V + 1)] || 0.1) * f) * g; };
  const on = (p, h) => { const d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], l = Math.hypot(...d), r = rad(d) + h; return [C[0] + d[0] / l * r, C[1] + d[1] / l * r, C[2] + d[2] / l * r]; };
  const pos = [], nor = [], col = [], idx = [], from = [], base = tone(a, keep, face).map((v) => Math.min(150, v * 0.78 + 12)), rnd = noise(style === 'part' ? 7 : 19);
  const put = (p, n, k) => { const l = Math.hypot(...n) || 1; pos.push(...p); { const x = p[0] - C[0], y = p[1] - C[1], z = p[2] - C[2]; from.push(W[ix(Math.floor((Math.atan2(x, z) / D + 180) / 5), Math.floor((Math.asin(y / Math.hypot(x, y, z)) / D + 90) / 5))]); } nor.push(...n.map((v) => Math.round(v / l * 127)), 0); col.push(...base.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))), 0); return pos.length / 3 - 1; };
  // 두피를 덮는 바탕
  const N = 60, M = 12, grid = []; for (let i = 0; i <= N; i++) { const az = i / N * 360 - 180, sa = Math.sin(az * D), ca = Math.cos(az * D), y1 = line(az); let lo = -80, hi = 89; for (let k = 0; k < 18; k++) { const e = (lo + hi) / 2, d = [sa * Math.cos(e * D), Math.sin(e * D), ca * Math.cos(e * D)]; if (C[1] + d[1] * rad(d) > y1) hi = e; else lo = e; } const row = []; for (let j = 0; j <= M; j++) { const e = (90 - (90 - lo) * j / M) * D, d = [sa * Math.cos(e), Math.sin(e), ca * Math.cos(e)], r = rad(d) + (j === M ? -0.001 : 0.007 + 0.007 * Math.min(1, (1 - j / M) * 2.2)); row.push(put([C[0] + d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r], d, j > M - 2 ? 0.9 : 0.72)); } grid.push(row); }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const p = grid[i][j], q = grid[i + 1][j], r = grid[i + 1][j + 1], s = grid[i][j + 1]; idx.push(p, s, r, p, r, q); }
  /** 머리 한 묶음. pts = [x, y, z, 살갗에서 뜬 높이], w 너비 */
  const lock = (pts, w, k = 1, thick = 0.007) => {
    const S = 8, P = []; for (let i = 0; i <= S; i++) { const t = i / S * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(t)), f = t - j, g = (o) => pts[Math.max(0, Math.min(pts.length - 1, j + o))], m = [0, 1, 2, 3].map((c) => 0.5 * (2 * g(0)[c] + (g(1)[c] - g(-1)[c]) * f + (2 * g(-1)[c] - 5 * g(0)[c] + 4 * g(1)[c] - g(2)[c]) * f * f + (3 * g(0)[c] - g(-1)[c] - 3 * g(1)[c] + g(2)[c]) * f * f * f)); P.push(on(m, m[3])); }
    let last = null; for (let i = 0; i <= S; i++) { const p = P[i], q = P[Math.max(0, i - 1)], r = P[Math.min(S, i + 1)], T = [r[0] - q[0], r[1] - q[1], r[2] - q[2]], O = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], ol = Math.hypot(...O); O.forEach((v, c) => { O[c] = v / ol; }); const X = [T[1] * O[2] - T[2] * O[1], T[2] * O[0] - T[0] * O[2], T[0] * O[1] - T[1] * O[0]], xl = Math.hypot(...X) || 1; X.forEach((v, c) => { X[c] = v / xl; });
      const t = i / S, ww = w * (t < 0.35 ? 0.65 + t : 1) * Math.pow(Math.max(0, 1 - Math.pow(t, 3.2)), 0.75) + 0.0006, hh = thick * (1 - t * 0.75), c = k * (0.72 + 0.42 * Math.sin(Math.min(1, t * 1.15) * 2.6)), at = (x, o) => p.map((v, d) => v + X[d] * x + O[d] * o), n = (x, o) => O.map((v, d) => v * o + X[d] * x);
      const ring = [put(at(-ww, -hh * 0.3), n(-0.8, 0.6), c * 0.80), put(at(-ww * 0.35, hh), n(-0.35, 1), c * 1.08), put(at(ww * 0.35, hh), n(0.35, 1), c), put(at(ww, -hh * 0.3), n(0.8, 0.6), c * 0.76)];
      if (last) for (let j = 0; j < 3; j++) idx.push(last[j], last[j + 1], ring[j + 1], last[j], ring[j + 1], ring[j]); last = ring; }
  };
  const j = (v) => (rnd() - 0.5) * 2 * v, dir = (az, y, r = 0.09) => [Math.sin(az * D) * r, y, C[2] + Math.cos(az * D) * r];
  // 옆과 뒤: 짧게 눌러 내린 머리. 위로 갈수록 덮는다
  for (const [y0, len, h, n] of [[1.700, 0.055, 0.004, 26], [1.735, 0.065, 0.006, 26], [1.770, 0.075, 0.009, 24]]) for (let i = 0; i < n; i++) { const az = 66 + (i + 0.5) / n * 228 + j(3), A = az > 180 ? az - 360 : az, e = line(A) - 0.004 + (h > 0.01 ? h * 1.2 : 0), y1 = Math.max(e, y0 - len + j(0.008)); if (y0 - y1 < 0.018) continue; const s = A > 0 ? 1 : -1; lock([[...dir(A - s * 3, y0 + 0.02), h * 0.6], [...dir(A, (y0 + y1) / 2 + 0.008), h + 0.004], [...dir(A + s * 4 + j(3), y1), h * 0.45]], 0.0135, 0.86 + j(0.12), 0.005); }
  const crown = [0.004, 1.812, -0.012];
  // 뒤통수: 가마에서 뒤로 떨어지는 층
  for (const [n, y1, h] of [[17, 1.690, 0.010], [15, 1.722, 0.014], [11, 1.752, 0.018]]) for (let i = 0; i < n; i++) { const az = 84 + (i + 0.5) / n * 192 + j(4), A = az > 180 ? az - 360 : az, y = y1 + j(0.010); lock([[crown[0] + Math.sin(A * D) * 0.012, crown[1], crown[2] + Math.cos(A * D) * 0.012, h * 0.75], [...dir(A, 1.790, 0.062), h], [...dir(A + j(4), (1.77 + y) / 2, 0.088), h * 0.9], [...dir(A + j(7), y, 0.092), h * 0.35]], 0.0165, 0.95 + j(0.14)); }
  if (style === 'part') { // 가르마: 한쪽으로 치우친 선에서 양옆으로 풍성하게 넘겨 눈썹 끝에서 휜다
    const px = 0.024; for (const lay of [0, 1, 2]) for (const s of [-1, 1]) { const n = 11 - lay; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n + j(0.02), z = 0.128 - t * 0.135, y = 1.770 + 0.045 * Math.sin(Math.min(1, t * 1.6) * 1.57), far = s > 0 ? 0.084 : 0.088, end = 1.706 + lay * 0.014 + t * 0.024 + j(0.006), H = 0.012 + lay * 0.005 + (1 - t) * 0.010, zz = z + 0.012 - t * 0.02;
      lock([[px + s * 0.003, y - (lay ? 0 : 0.006), z, H * (lay ? 0.55 : 0.2)], [px + s * (s > 0 ? 0.022 : 0.036), y + (lay ? 0.004 : -0.004), z + 0.006, H * (lay ? 1 : 0.6)], [s * (far - 0.026), 1.772 + t * 0.01, zz + (1 - t) * 0.012, H], [s * (far - 0.006), (1.768 + end) / 2, zz + (1 - t) * 0.010, H * 0.7], [s * far, end, zz - 0.012 + (1 - t) * 0.012 + j(0.006), H * 0.4 + (1 - t) * 0.005]], 0.0165 - lay * 0.001, 1.0 + j(0.15)); } }
  } else { // 앞머리를 자연스럽게 내리고 한쪽을 쉼표처럼 말아 올린다
    for (const lay of [0, 1, 2]) { const n = 19 - lay * 2; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, A = -88 + t * 176 + j(3), f = Math.cos(A * D), gap = Math.exp(-(((A - 16) / 9) ** 2)), end = 1.709 + lay * 0.014 + gap * 0.026 + (1 - f) * 0.006 + j(0.006), H = 0.012 + lay * 0.005 + f * 0.004, sw = A > 16 ? 9 : -9;
      lock([[crown[0] + Math.sin(A * D) * 0.010, 1.812, crown[2] + 0.012, H * 0.7], [...dir(A * 0.85, 1.806, 0.052), H], [...dir(A + sw * 0.3, 1.768, 0.088), H * 0.95], [...dir(A + sw, (1.768 + end) / 2, 0.092), H * 0.6], [...dir(A + sw * 1.9 + j(4), end, 0.094), H * 0.34]], 0.0160, 0.98 + j(0.16)); } }
  }
  return { pos, nor, col, idx, from };
}
/** 얼굴마다 어울리는 머리 */
const SHORT = new Set(['mhero0', 'mhero2', 'm_ami', 'm_hyeolgyo', 'm_sorim', 'm_gongdong', 'm_cheongseong', 'm_dangga', 'm_nokrim']);
export const styleOf = (m) => (SHORT.has(m) ? 'dandy' : 'part');
