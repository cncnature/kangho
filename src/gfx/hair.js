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
/** 이마와 뺨의 살빛 */
function flesh(a, face) { const c = [0, 0, 0]; let n = 0; for (let i = 0; i < face.length; i++) if (face[i] && a.pos[i * 3 + 2] < 0.02 && a.pos[i * 3 + 1] > 1.56 && a.pos[i * 3 + 1] < 1.66) { n++; for (let j = 0; j < 3; j++) c[j] += a.col[i * 4 + j]; } return n ? c.map((v) => v / n) : [230, 184, 148]; }
const smooth = (t) => t * t * (3 - 2 * t), noise = (s) => () => { s = s * 16807 % 2147483647; return s / 2147483647; };
/** 이마, 구레나룻, 귀 위, 뒷목을 잇는 머리선의 높이 (정면 0도, 뒤통수 180도) */
const LINE = [[0, 1.765], [22, 1.761], [40, 1.747], [52, 1.740], [64, 1.732], [72, 1.704], [79, 1.692], [86, 1.698], [92, 1.714], [106, 1.714], [114, 1.690], [124, 1.655], [145, 1.630], [180, 1.624]];
const line = (az) => { az = Math.abs(az); for (let i = 1; i < LINE.length; i++) if (az <= LINE[i][0]) { const [a, y] = LINE[i - 1], [b, z] = LINE[i]; return y + (z - y) * smooth((az - a) / (b - a)); } return 1.624; };
/** 짧은 머리 한 벌. from = 같은 뼈에 매일 두피의 점(목을 돌려도 살이 머리카락을 뚫지 않는다). 옆과 뒤는 짧게 밀고 앞머리를 위로 세운 스포츠 머리 */
export function hair(a, keep, face, dye) {
  // 두상: 방향마다 가운데에서 살갗까지의 거리
  const R = new Float32Array(AZ * EL), W = new Int32Array(AZ * EL).fill(-1), F = new Uint8Array(AZ * EL), ix = (u, v) => ((u % AZ) + AZ) % AZ + Math.max(0, Math.min(EL - 1, v)) * AZ;
  for (let i = 0; i < keep.length; i++) { if (!keep[i]) continue; const x = a.pos[i * 3], y = a.pos[i * 3 + 1] - C[1], z = a.pos[i * 3 + 2] - C[2], r = Math.hypot(x, y, z); if (r > 0.135 || y < -0.10 || (Math.abs(x) > 0.086 && y < 0.02 && y > -0.07 && z > -0.045)) continue; if (!face[i] && (y > 0.113 || z < -0.112)) continue; const k = ix(Math.floor((Math.atan2(x, z) / D + 180) / 5), Math.floor((Math.asin(y / r) / D + 90) / 5)); if (face[i] ? !(F[k] && r <= R[k]) : !F[k] && r > R[k]) { R[k] = r; W[k] = i; if (face[i]) F[k] = 1; } }
  for (let n = 0; n < 4; n++) { const S = R.slice(); for (let v = 0; v < EL; v++) for (let u = 0; u < AZ; u++) if (!S[ix(u, v)]) { let s = 0, c = 0; for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const o = ix(u + p, v + q), r = S[o]; if (r) { s += r; c++; W[ix(u, v)] = W[o]; } } if (c) R[ix(u, v)] = s / c; } }
  for (let n = 0; n < 2; n++) { const S = R.slice(); for (let v = 0; v < EL; v++) for (let u = 0; u < AZ; u++) { let s = 0, c = 0; for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const r = S[ix(u + p, v + q)]; if (r) { s += r; c++; } } if (c) R[ix(u, v)] = s / c; } }
  const rad = (d) => { const l = Math.hypot(...d) || 1, u = (Math.atan2(d[0], d[2]) / D + 180) / 5 - 0.5, v = (Math.asin(d[1] / l) / D + 90) / 5 - 0.5, U = Math.floor(u), V = Math.floor(v), f = u - U, g = v - V; return ((R[ix(U, V)] || 0.1) * (1 - f) + (R[ix(U + 1, V)] || 0.1) * f) * (1 - g) + ((R[ix(U, V + 1)] || 0.1) * (1 - f) + (R[ix(U + 1, V + 1)] || 0.1) * f) * g; };
  const on = (p, h) => { const d = [p[0] - C[0], p[1] - C[1], p[2] - C[2]], l = Math.hypot(...d), r = rad(d) + h; return [C[0] + d[0] / l * r, C[1] + d[1] / l * r, C[2] + d[2] / l * r]; };
  const pos = [], nor = [], col = [], idx = [], from = [], base = (dye ?? tone(a, keep, face)).map((v) => Math.min(150, v * 0.78 + 12)), rnd = noise(7);
  const skin = flesh(a, face); /* m = 살빛이 비치는 정도 */
  const put = (p, n, k, m = 0) => { const l = Math.hypot(...n) || 1; pos.push(...p); { const x = p[0] - C[0], y = p[1] - C[1], z = p[2] - C[2]; from.push(W[ix(Math.floor((Math.atan2(x, z) / D + 180) / 5), Math.floor((Math.asin(y / Math.hypot(x, y, z)) / D + 90) / 5))]); } nor.push(...n.map((v) => Math.round(v / l * 127)), 0); col.push(...base.map((v, i) => Math.max(0, Math.min(255, Math.round(v * k * (1 - m) + skin[i] * m)))), 0); return pos.length / 3 - 1; };
  // 두피를 덮는 바탕
  const N = 72, M = 18, grid = []; for (let i = 0; i <= N; i++) { const az = i / N * 360 - 180, sa = Math.sin(az * D), ca = Math.cos(az * D), y1 = line(az); let lo = -80, hi = 89; for (let k = 0; k < 18; k++) { const e = (lo + hi) / 2, d = [sa * Math.cos(e * D), Math.sin(e * D), ca * Math.cos(e * D)]; if (C[1] + d[1] * rad(d) > y1) hi = e; else lo = e; } const row = []; for (let j = 0; j <= M; j++) { const e = (90 - (90 - lo) * j / M) * D, d = [sa * Math.cos(e), Math.sin(e), ca * Math.cos(e)], r = rad(d) + (j === M ? -0.001 : 0.0055 + 0.004 * Math.min(1, (1 - j / M) * 2.2)); row.push(put([C[0] + d[0] * r, C[1] + d[1] * r, C[2] + d[2] * r], d, 0.78 + 0.10 * ((i * 7 + j * 5) % 3), Math.abs(az) > 58 ? 0.30 * Math.max(0, 1 - (M - j) / 5) : j === M ? 0.45 : j === M - 1 ? 0.15 : 0)); } grid.push(row); }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const p = grid[i][j], q = grid[i + 1][j], r = grid[i + 1][j + 1], s = grid[i][j + 1]; idx.push(p, s, r, p, r, q); }
  const j = (v) => (rnd() - 0.5) * 2 * v, unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
  /** 뿌리에서 끝으로 가늘어지는 머리 한 묶음. d0 에서 d1 로 휘며 자란다 */
  const tuft = (root, d0, d1, len, w, k) => {
    let p = root, last = null; const S = 6, n = 5; for (let i = 0; i <= S; i++) { const t = i / S, T = unit(d0.map((v, c) => v + (d1[c] - v) * t)), X = unit(cross(T, [0.12, 0.25, 1])), Y = cross(X, T), f = i === S ? 0.05 : (0.85 + 0.35 * t) * Math.sqrt(1 - t * t * t), ring = [];
      for (let q = 0; q < n; q++) { const g = q / n * 6.2832, x = Math.cos(g), y = Math.sin(g); ring.push(put(p.map((v, c) => v + X[c] * x * w * f + Y[c] * y * w * 0.62 * f), X.map((v, c) => v * x + Y[c] * y * 1.3 + T[c] * 0.5), k * (0.74 + 0.40 * t))); }
      if (last) for (let q = 0; q < n; q++) { const z = (q + 1) % n; idx.push(last[q], ring[z], last[z], last[q], ring[q], ring[z]); } last = ring; p = p.map((v, c) => v + T[c] * len / S); }
  };
  // 정수리: 이마 선에서 가마까지. 앞은 길게 세워 뒤로 넘기고 뒤로 갈수록 짧아진다. 몇 올씩 한쪽으로 모여 결을 이룬다
  const at = (up, side) => [Math.sin(side * D), Math.cos(side * D) * Math.sin(up * D), Math.cos(side * D) * Math.cos(up * D)];
  for (let row = 0; row < 22; row++) { const t = row / 21, up = 36 + t * 116, wide = 50 - t * 6, n = 25 - (row % 2) - Math.round(t * 5); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, side = u * wide + j(1.6), e = Math.abs(side) / wide, o = at(up + (row ? j(2.2) : 0) + (row < 4 ? e * e * 6 : 0), side), root = on(o.map((v, c) => C[c] + v * 0.1), 0.001), len = ((0.050 - 0.030 * t) * (1 - 0.50 * e * e) + j(0.005)) * (row < 2 ? 0.86 : 1), lift = 1.05 - t * 0.55, wave = Math.sin(side * 0.42 + row * 1.7) * 0.16;
      tuft(root, unit([o[0] * 0.55 + 0.04, o[1] + lift, o[2] * 0.62 + 0.05]), unit([o[0] * 0.75 + 0.20 + wave + j(0.10), o[1] * 0.55 + lift * 0.42, o[2] * 0.20 - 0.95 - t * 0.30 + j(0.10)]), len, 0.0072 - 0.0012 * t, 1.0 + j(0.13)); } }
  // 옆과 뒤: 바짝 깎은 머리의 결. 위로 갈수록 조금 길다
  for (const [y, len, n] of [[1.798, 0.024, 44], [1.786, 0.022, 48], [1.774, 0.020, 52], [1.762, 0.017, 54], [1.749, 0.014, 54]]) for (let i = 0; i < n; i++) { const az = 52 + (i + (y > 1.76 ? 0.5 : 0)) / n * 256 + j(2), A = az > 180 ? az - 360 : az; if (y < line(A) + 0.018) continue; const o = [Math.sin(A * D), 0, Math.cos(A * D)], root = on([o[0] * 0.09, y + j(0.004), C[2] + o[2] * 0.09], 0.001);
    tuft(root, unit([o[0] * 0.32, -0.6, o[2] * 0.32 - 0.45]), unit([o[0] * 0.10, -0.85, o[2] * 0.10 - 0.55]), len, 0.0052, 0.86 + j(0.12)); }
  return { pos, nor, col, idx, from };
}
