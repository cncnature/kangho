// 효과음을 짓는 곳. 소리마다 때리는 앞머리, 몸통, 낮은 울림, 꼬리를 겹쳐 한 번에 파형으로 굽는다.
// 화면도 소리 장치도 쓰지 않으므로 시험에서 그대로 재고 들어 볼 수 있다.
export const SR = 44100;
const TAU = Math.PI * 2, clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
/** 소리마다 늘 같은 우연 */
const seeded = (s) => { let a = 7; for (const c of s) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** 한 소리를 담는 그릇. 시각과 길이는 초, 높이는 Hz */
class Pot {
  constructor(d, r) { this.b = new Float32Array(Math.ceil(d * SR)); this.r = r; }
  each(t, d, f) { const i0 = Math.round(t * SR), n = Math.min(Math.round(d * SR), this.b.length - i0); for (let i = 0; i < n; i++) this.b[i0 + i] += f(i / SR, i / n); return this; }
  /** 거르개를 지난 바람 소리. f0 에서 f1 로 옮겨 간다. at 은 가장 큰 때(0~1) */
  wind(t, d, f0, f1, v, { q = 0.8, at = 0.05, type = 'b', bend = 1 } = {}) { let lo = 0, bp = 0; const r = this.r, k = 1 / q; return this.each(t, d, (_, u) => { const f = f0 * (f1 / f0) ** (u ** bend), g = Math.tan(Math.PI * Math.min(f, 19000) / SR), a1 = 1 / (1 + g * (g + k)), x = r() * 2 - 1, v3 = x - lo, v1 = a1 * bp + g * a1 * v3, v2 = lo + g * v1; bp = 2 * v1 - bp; lo = 2 * v2 - lo; const y = type === 'l' ? v2 : type === 'h' ? x - k * v1 - v2 : v1 * k; return y * 1.9 * v * (u < at ? u / at : ((1 - u) / (1 - at)) ** 2.4); }); }
  /** 떨어지는 낮은 울림: 큰북과 땅의 떨림 */
  sub(t, d, f0, f1, v, { drop = 0.12, fold = 1.4 } = {}) { let p = 0; return this.each(t, d, (s, u) => { p += TAU * (f1 + (f0 - f1) * Math.exp(-s / (d * drop))) / SR; return Math.tanh(Math.sin(p) * fold) * 0.72 * v * Math.min(1, s * 900) * (1 - u) ** 2.2; }); }
  /** 쇠: 서로 어긋난 높이들이 따로 사라진다 */
  metal(t, d, f, v, parts = [1, 1.47, 2.09, 2.76, 3.63, 4.71, 6.15, 7.9]) { for (const [i, m] of parts.entries()) { const w = TAU * f * m * (1 + (this.r() - 0.5) * 0.012), a = v / (1 + i * 0.45), k = (2.2 + i * 1.5) / d, ph = this.r() * TAU; if (f * m > 17000) continue; this.each(t, d, (s) => Math.sin(w * s + ph) * a * Math.exp(-s * k) * Math.min(1, s * 2500) * Math.min(1, (d - s) * 8)); } return this; }
  /** 금관과 현: 어긋난 톱니파 여럿을 밝기가 열렸다 닫히는 거르개로 묶는다 */
  brass(t, d, f, v, { bright = 7, rise = 0.06, voices = 5, wide = 0.008, hold = 0.45, vib = 0 } = {}) { const ph = Array.from({ length: voices }, () => this.r()), df = ph.map((_, i) => 1 + (voices > 1 ? (i / (voices - 1) - 0.5) * 2 * wide : 0)); let a = 0, b = 0, c = 0; return this.each(t, d, (s, u) => { let x = 0; const vb = vib ? 1 + Math.sin(s * TAU * 5.4) * vib * Math.min(1, s * 2) : 1; for (let i = 0; i < voices; i++) { const st = f * df[i] * vb / SR; ph[i] = (ph[i] + st) % 1; const p = ph[i]; x += 2 * p - 1 - (p < st ? (2 - p / st) * (p / st) - 1 : p > 1 - st ? ((p - 1) / st + 2) * ((p - 1) / st) + 1 : 0); } const e = Math.min(1, s / rise) * (u < hold ? 1 : ((1 - u) / (1 - hold)) ** 1.7), k = 1 - Math.exp(-TAU * Math.min(15000, f * (1.2 + bright * e * e)) / SR); a += k * (x / voices - a); b += k * (a - b); c += k * (b - c); return (b + c) * 0.85 * v * e; }); }
  /** 사람 목소리 같은 합창 '아' */
  choir(t, d, f, v, rise = 0.25) { const F = [[700, 1], [1120, 0.55], [2650, 0.2]].map(([fr, g]) => ({ g, w: 2 * Math.cos(TAU * fr / SR) * 0.988, y1: 0, y2: 0 })), ph = [0, 1, 2, 3, 4, 5].map(() => this.r()), df = ph.map(() => 1 + (this.r() - 0.5) * 0.016), sp = ph.map(() => 4.6 + this.r() * 1.6); return this.each(t, d, (s, u) => { let x = 0; for (let i = 0; i < 6; i++) { ph[i] = (ph[i] + f * df[i] * (1 + 0.006 * Math.sin(s * TAU * sp[i])) / SR) % 1; x += 2 * ph[i] - 1; } x = x / 6 + (this.r() - 0.5) * 0.04; let y = 0; for (const o of F) { const n = x + o.w * o.y1 - 0.976 * o.y2; o.y2 = o.y1; o.y1 = n; y += n * o.g; } return y * 0.02 * v * Math.min(1, s / rise) * Math.min(1, (1 - u) * 2.4) ** 1.5; }); }
  /** 돌과 불티: 잘게 튀는 조각들 */
  grit(t, d, n, f0, f1, v) { for (let i = 0; i < n; i++) { const u = this.r() ** 1.7; this.wind(t + u * d, 0.012 + this.r() * 0.05, f0 + (f1 - f0) * this.r(), f0, v * (1 - u) * (0.4 + this.r() * 0.6), { q: 2.4, at: 0.02 }); } return this; }
  /** 날 선 앞머리 */
  snap(t, v, f = 5200) { return this.wind(t, 0.022, f, f * 0.35, v, { q: 0.6, at: 0.01, type: 'h' }); }
  /** 뒤로 되감기듯 차오르는 소리 */
  swell(t, d, f0, f1, v) { let lo = 0; const r = this.r; return this.each(t, d, (s, u) => { const k = 1 - Math.exp(-TAU * (f0 * (f1 / f0) ** u) / SR); lo += k * (r() * 2 - 1 - lo); return lo * v * u ** 2.6 * 1.6; }); }
  /** 전기: 끊겼다 이어지는 지지직 */
  zap(t, d, f, v) { let on = 0, p = 0; const r = this.r; return this.each(t, d, (s, u) => { if (r() < 0.012) on = r() < 0.62 ? 1 : 0; p += f * (1 + r() * 1.8) / SR; return on * ((p % 1) * 2 - 1) * v * (1 - u) ** 1.6; }); }
}
/** 큰북 한 대. 웅장함의 밑바탕이라 여러 소리가 함께 쓴다 */
const taiko = (p, t, v, f = 62) => p.sub(t, 0.85, f * 2.7, f, v, { drop: 0.05 }).sub(t, 0.32, f * 5, f * 1.7, v * 0.4, { drop: 0.07 }).wind(t, 0.09, 1800, 260, v * 0.75, { q: 0.6, at: 0.01, type: 'l' }).snap(t, v * 0.2, 3600);
/** 영화 예고편의 '쾅': 땅이 꺼지고 금관이 짓누른다 */
const boom = (p, t, v, d = 1.8) => p.sub(t, d, 150, 31, v, { drop: 0.06, fold: 2 }).wind(t, d * 0.7, 2600, 60, v * 0.95, { q: 0.5, at: 0.006, type: 'l', bend: 0.4 }).snap(t, v * 0.5);
const braam = (p, t, d, f, v) => { for (const [m, g] of [[1, 1], [1.5, 0.55], [2, 0.6], [0.5, 0.8]]) p.brass(t, d, f * m, v * g, { bright: 13, rise: 0.09, wide: 0.013, hold: 0.3, voices: 4 }); return p; };
/** 용의 울음: 목이 떨리는 낮은 소리에 숨을 섞는다 */
const roar = (p, t, d, v) => { let a = 0, lo = 0, bp = 0; return p.each(t, d, (s, u) => { const f = 88 + 60 * Math.sin(Math.PI * u) - 30 * u, k = 0.55 + 0.45 * Math.sin(TAU * 27 * s + 2 * Math.sin(TAU * 7 * s)); a = (a + f * (1 + (p.r() - 0.5) * 0.24) / SR) % 1; const x = (a * 2 - 1) * k + (p.r() - 0.5) * 0.9 * k, g = TAU * (420 + 620 * Math.sin(Math.PI * u)) / SR; lo += g * bp; bp += g * (x - lo - 0.5 * bp); return (bp * 1.3 + lo * 0.5) * v * Math.min(1, s * 9) * Math.min(1, (1 - u) * 2.5); }); };
const chord = (p, t, d, fs, v, o) => { for (const f of fs) p.brass(t, d, f, v, o); return p; };
const D = 73.42, n = (k) => D * 2 ** (k / 12); // 모든 가락은 D 를 으뜸으로 삼아 음악과 부딪치지 않게 한다
/**
 * 소리책: 이름 -> [길이, 짓는 법, 크기, 벌 수, 울림, 누름]
 * 울림은 큰 홀로 보내는 양, 누름은 이 소리가 날 때 음악을 잠깐 낮추는 양이다
 */
export const BOOK = {
  // 싸움의 바탕
  swing: [0.34, (p, i) => p.wind(0, 0.26, 420 + i * 70, 2700 + i * 300, 0.9, { q: 1.5, at: 0.42 }).wind(0.03, 0.2, 5200, 9000, 0.22, { q: 1, at: 0.4 }).sub(0.05, 0.16, 150, 70, 0.2), 0.3, 3, 0.08],
  hit: [0.42, (p, i) => p.snap(0, 0.7).sub(0, 0.3, 240 - i * 16, 52, 1, { drop: 0.08 }).wind(0, 0.13, 3200, 340, 0.85, { q: 0.6, at: 0.01, type: 'l' }).wind(0.004, 0.09, 1500 + i * 200, 700, 0.5, { q: 1.6, at: 0.02 }).grit(0.02, 0.16, 5, 2200, 6000, 0.28), 0.62, 4, 0.1],
  crit: [0.95, (p, i) => p.snap(0, 1, 7600).sub(0, 0.7, 260, 38, 1.1, { drop: 0.06, fold: 2.2 }).wind(0, 0.3, 5200, 240, 1, { q: 0.5, at: 0.006, type: 'l' }).metal(0, 0.8, 880 + i * 90, 0.2).wind(0.02, 0.42, 7800, 2400, 0.3, { q: 1.2 }).grit(0.03, 0.3, 9, 2600, 8000, 0.3), 0.9, 3, 0.22, 0.12],
  kill: [0.75, (p, i) => p.sub(0, 0.6, 190 - i * 14, 36, 1.1, { drop: 0.09 }).wind(0, 0.34, 1700, 90, 0.8, { q: 0.5, at: 0.01, type: 'l' }).grit(0.02, 0.3, 8, 700, 3600, 0.4), 0.6, 3, 0.16],
  ouch: [0.6, (p) => p.sub(0, 0.45, 170, 44, 1.1, { drop: 0.1, fold: 2.4 }).wind(0, 0.2, 1300, 160, 0.9, { q: 0.7, at: 0.01, type: 'l' }).wind(0.01, 0.4, 420, 180, 0.4, { q: 3 }), 0.8, 2, 0.08, 0.18],
  dash: [0.5, (p) => p.wind(0, 0.42, 300, 4200, 1, { q: 1.1, at: 0.3 }).wind(0.02, 0.3, 7000, 2600, 0.3, { q: 0.8, at: 0.3 }).sub(0, 0.3, 120, 48, 0.55), 0.42, 2, 0.14],
  dead: [3.4, (p) => { boom(p, 0, 1, 2.4); chord(p, 0.1, 3, [n(-12), n(0), n(3), n(8)], 0.42, { bright: 4, rise: 0.2, hold: 0.2 }); p.choir(0.3, 2.8, n(15), 0.4); }, 0.95, 1, 0.5, 0.6],
  threat: [1, (p) => p.swell(0, 0.62, 120, 2600, 0.9).brass(0, 0.85, 55, 0.8, { bright: 9, rise: 0.5, hold: 0.7, wide: 0.02 }).wind(0.4, 0.3, 900, 3400, 0.3, { q: 3, at: 0.6 }), 0.6, 2, 0.28],
  // 무공을 펼칠 때, 다섯 기운
  cast: [0.8, (p) => p.swell(0, 0.24, 300, 3200, 0.6).sub(0.18, 0.5, 170, 46, 0.9).wind(0.18, 0.5, 2600, 400, 0.6, { q: 0.8, at: 0.03 }), 0.55, 1, 0.2],
  cast_fire: [1.1, (p) => p.swell(0, 0.2, 200, 2400, 0.7).wind(0.14, 0.9, 1500, 170, 1, { q: 0.5, at: 0.08, type: 'l' }).sub(0.14, 0.7, 130, 38, 1).grit(0.16, 0.8, 26, 1400, 6200, 0.34), 0.66, 2, 0.22],
  cast_yin: [1.3, (p) => { p.swell(0, 0.24, 500, 7000, 0.5).sub(0.2, 0.7, 120, 42, 0.7); for (const [i, m] of [1, 1.498, 2.245, 2.997].entries()) p.metal(0.18 + i * 0.03, 1, 740 * m, 0.16, [1, 2.01, 3.03, 4.2]); p.wind(0.18, 0.8, 9000, 3000, 0.34, { q: 0.9 }); }, 0.58, 2, 0.36],
  cast_blade: [0.9, (p, i) => p.wind(0, 0.3, 800, 7200, 0.9, { q: 1.4, at: 0.5 }).snap(0.16, 0.7, 8200).metal(0.16, 0.7, 1480 + i * 130, 0.24, [1, 1.52, 2.31, 3.17, 4.4]).sub(0.16, 0.34, 210, 60, 0.7), 0.58, 3, 0.22],
  cast_venom: [1.1, (p) => { p.wind(0, 0.9, 380, 900, 0.8, { q: 5, at: 0.3 }).sub(0.1, 0.7, 96, 40, 0.8); for (let i = 0; i < 9; i++) p.sub(0.1 + p.r() * 0.7, 0.09, 180 + p.r() * 200, 420 + p.r() * 300, 0.34, { drop: 0.5, fold: 1 }); }, 0.56, 1, 0.2],
  cast_fist: [0.75, (p) => { taiko(p, 0.04, 1); p.wind(0, 0.2, 260, 1600, 0.7, { q: 0.9, at: 0.5 }); }, 0.66, 2, 0.18],
  // 무공이 터질 때
  fx_burst: [2, (p) => { boom(p, 0, 1); p.grit(0.05, 1.1, 34, 500, 4200, 0.4); }, 0.95, 2, 0.36, 0.16],
  fx_meteor: [2.6, (p) => { p.wind(0, 0.5, 5200, 420, 0.7, { q: 1.6, at: 0.8 }); boom(p, 0.42, 1.15, 2.1); p.grit(0.48, 1.4, 46, 400, 3600, 0.46); }, 1, 2, 0.42, 0.24],
  fx_strike: [1.7, (p) => p.snap(0, 1.2, 9000).zap(0, 0.34, 2100, 0.6).wind(0, 1.5, 6400, 90, 1.1, { q: 0.5, at: 0.004, type: 'l', bend: 0.35 }).sub(0.01, 1.1, 170, 34, 1), 0.92, 3, 0.4, 0.12],
  fx_wave: [1.9, (p) => p.wind(0, 1.7, 180, 1900, 1.2, { q: 0.6, at: 0.4 }).wind(0.3, 1.4, 5200, 1200, 0.5, { q: 0.6, at: 0.3 }).sub(0.2, 1.3, 74, 36, 0.9, { drop: 0.6 }), 0.8, 1, 0.3],
  fx_dragon: [2.4, (p) => { braam(p, 0, 2.1, 49, 0.85); roar(p, 0, 2.1, 1); p.wind(0, 1.9, 260, 2200, 0.8, { q: 0.8, at: 0.5 }); }, 0.95, 1, 0.42, 0.24],
  fx_dragonfall: [2.8, (p) => { roar(p, 0, 1.2, 0.9); boom(p, 0.5, 1.15, 2.2); braam(p, 0.5, 1.9, 36.7, 0.6); p.grit(0.6, 1.2, 30, 400, 3600, 0.4); }, 1, 1, 0.45, 0.3],
  fx_bell: [3.4, (p) => { p.metal(0, 3.2, 98, 0.62, [0.5, 1, 1.19, 1.5, 2, 2.51, 3.01, 4.17, 5.43]); taiko(p, 0, 1, 49); p.snap(0, 0.4, 4200); }, 0.95, 1, 0.5, 0.2],
  fx_palmfall: [1.4, (p) => { p.wind(0, 0.2, 400, 1600, 0.6, { at: 0.8 }); boom(p, 0.1, 1, 1.2); p.grit(0.14, 0.6, 16, 500, 3000, 0.4); }, 0.88, 2, 0.28, 0.1],
  fx_palm: [1.2, (p) => { boom(p, 0, 0.95, 1.05); p.wind(0, 0.5, 900, 150, 0.6, { q: 1.2, at: 0.04 }); }, 0.82, 2, 0.24, 0.08],
  fx_bigsword: [2.2, (p) => { p.wind(0, 0.34, 300, 3600, 0.8, { q: 1.3, at: 0.7 }); boom(p, 0.24, 1.05, 1.7); p.metal(0.24, 1.6, 330, 0.34); }, 0.98, 1, 0.4, 0.2],
  fx_ring: [0.9, (p) => p.sub(0, 0.6, 210, 52, 0.8).wind(0, 0.6, 700, 4600, 0.6, { q: 1.1, at: 0.1 }).metal(0, 0.7, 620, 0.12), 0.5, 2, 0.26],
  fx_sigil: [1.6, (p) => { for (const k of [24, 31, 36]) p.choir(0, 1.5, n(k), 0.5, 0.12); p.sub(0, 0.8, 110, 37, 0.8).wind(0, 1, 7000, 2200, 0.24, { q: 0.8 }); }, 0.6, 1, 0.4],
  fx_petals: [1, (p) => { for (let i = 0; i < 7; i++) p.wind(i * 0.07, 0.24, 2600 + p.r() * 2600, 6800, 0.5, { q: 2.6, at: 0.4 }); p.sub(0, 0.3, 160, 60, 0.4); }, 0.44, 2, 0.24],
  fx_pillar: [1.1, (p) => p.wind(0, 0.9, 160, 1500, 1, { q: 0.7, at: 0.2 }).sub(0, 0.8, 60, 96, 0.8, { drop: 0.8 }).grit(0.05, 0.7, 14, 900, 4200, 0.3), 0.62, 2, 0.28],
  fx_frost: [1.3, (p) => { p.snap(0, 0.7, 9000); for (let i = 0; i < 11; i++) p.metal(p.r() * 0.34, 0.5, 1900 + p.r() * 3400, 0.13, [1, 2.76, 5.4]); p.wind(0, 0.8, 8200, 2600, 0.5, { q: 0.7 }).sub(0, 0.5, 190, 50, 0.7).grit(0.04, 0.5, 18, 4200, 11000, 0.34); }, 0.62, 2, 0.32],
  fx_bolt: [1.3, (p) => p.snap(0, 1, 9800).zap(0, 0.42, 1700, 0.7).wind(0, 1.1, 7000, 130, 0.9, { q: 0.5, at: 0.004, type: 'l', bend: 0.4 }).sub(0, 0.7, 210, 40, 0.8), 0.76, 3, 0.32],
  fx_rain: [1.4, (p) => { for (let i = 0; i < 14; i++) { const t = 0.12 + i * 0.075; p.wind(t, 0.14, 6800, 1500, 0.55, { q: 2, at: 0.3 }).sub(t + 0.05, 0.1, 210, 74, 0.34); } }, 0.6, 1, 0.24],
  fx_tornado: [2, (p) => p.each(0, 1.95, ((lo) => (s, u) => { const f = 240 + 300 * (0.5 + 0.5 * Math.sin(s * 17)) + 420 * u; lo += (1 - Math.exp(-TAU * f / SR)) * (p.r() * 2 - 1 - lo); return lo * 3.4 * Math.sin(Math.PI * u) ** 0.6; })(0)).sub(0, 1.7, 52, 70, 0.7, { drop: 0.8 }), 0.76, 1, 0.3],
  fx_beam: [1.4, (p) => { p.swell(0, 0.2, 900, 9000, 0.7).brass(0.16, 1.1, 110, 0.9, { bright: 24, rise: 0.01, wide: 0.02, hold: 0.5 }).brass(0.16, 1.1, 164.8, 0.6, { bright: 24, rise: 0.01, hold: 0.5 }).wind(0.16, 1.1, 5200, 700, 0.7, { q: 0.7 }).sub(0.16, 0.9, 140, 40, 0.9); }, 0.84, 1, 0.32, 0.1],
  // 큰 고비
  ult: [3, (p) => { p.swell(0, 0.42, 160, 6000, 0.9); boom(p, 0.4, 1.1, 2.3); braam(p, 0.4, 2.2, n(-12), 0.7); chord(p, 0.44, 1.9, [n(12), n(19), n(24)], 0.4, { bright: 9 }); for (const k of [24, 31]) p.choir(0.4, 2.4, n(k), 0.6, 0.06); }, 1, 1, 0.5, 0.5],
  burst: [2.8, (p) => { boom(p, 0, 1.2, 2.5); p.metal(0, 2, 196, 0.24).grit(0.08, 1.6, 40, 500, 5200, 0.4); chord(p, 0.02, 1.7, [n(0), n(7), n(12)], 0.34, { bright: 8 }); }, 1, 1, 0.46, 0.4],
  boss: [4, (p) => { for (const [t, v] of [[0, 0.8], [0.3, 0.6], [0.45, 0.7], [0.6, 1]]) taiko(p, t, v, 52); braam(p, 0.6, 3, n(-14), 1); p.choir(0.7, 2.8, n(13), 0.5, 0.4).choir(0.7, 2.8, n(12), 0.4, 0.4); boom(p, 0.6, 0.8, 2.6); }, 1, 1, 0.55, 0.6],
  raid: [2.8, (p) => { for (const [t, v] of [[0, 0.9], [0.17, 0.5], [0.34, 0.9], [0.51, 0.5], [0.68, 1]]) taiko(p, t, v, 58); chord(p, 0.68, 1.9, [n(0), n(7), n(12), n(15)], 0.42, { bright: 10, rise: 0.05 }); }, 0.95, 1, 0.42, 0.36],
  gate: [2.6, (p) => { p.swell(0, 0.8, 90, 5200, 0.9).each(0, 1, (s, u) => Math.sin(TAU * (48 + 60 * u * u) * s) * 0.5 * u); boom(p, 0.78, 0.9, 1.7); for (const k of [24, 31, 38]) p.choir(0.7, 1.8, n(k), 0.46, 0.1); }, 0.92, 1, 0.55, 0.3],
  seal: [1.8, (p) => { p.snap(0, 0.8, 8200).metal(0, 1.6, 523, 0.36); boom(p, 0, 0.7, 1.1); p.choir(0.05, 1.5, n(24), 0.5, 0.08); }, 0.82, 1, 0.45, 0.2],
  quest: [2.6, (p) => { taiko(p, 0, 0.9); chord(p, 0, 0.5, [n(0), n(12), n(19)], 0.4, { bright: 9 }); chord(p, 0.36, 2, [n(3), n(10), n(15), n(22)], 0.42, { bright: 9, hold: 0.35 }); taiko(p, 0.36, 1); }, 0.86, 1, 0.42, 0.34],
  clear: [3, (p) => { taiko(p, 0, 0.8); for (const [t, a, d] of [[0, [n(-4), n(8), n(15)], 0.5], [0.3, [n(-2), n(10), n(17)], 0.5], [0.6, [n(0), n(12), n(16), n(19), n(24)], 2.2]]) chord(p, t, d, a, 0.38, { bright: 9, hold: 0.4 }); taiko(p, 0.3, 0.7); boom(p, 0.6, 0.7, 1.6); }, 0.92, 1, 0.45, 0.42],
  rank: [4.6, (p) => { p.swell(0, 0.5, 200, 5200, 0.7); for (const [t, a, d] of [[0.46, [n(-4), n(8), n(12), n(15)], 0.9], [1.1, [n(-2), n(10), n(14), n(17)], 0.9], [1.74, [n(-12), n(0), n(12), n(16), n(19), n(24)], 2.8]]) chord(p, t, d, a, 0.36, { bright: 10, hold: 0.5 }); for (const [t, v] of [[0.46, 0.9], [1.1, 0.9], [1.42, 0.5], [1.58, 0.6], [1.74, 1]]) taiko(p, t, v); boom(p, 1.74, 0.8, 2.4); for (const k of [24, 28, 31]) p.choir(1.74, 2.7, n(k), 0.5, 0.1); }, 1, 1, 0.55, 0.62],
  level: [1.9, (p) => { taiko(p, 0, 0.7); chord(p, 0, 0.4, [n(12), n(19)], 0.4, { bright: 9 }); chord(p, 0.2, 1.6, [n(12), n(19), n(24), n(28)], 0.4, { bright: 10, hold: 0.3 }); p.wind(0.2, 1, 3000, 11000, 0.3, { q: 0.8, at: 0.2 }); }, 0.7, 1, 0.4, 0.2],
  disciple: [3, (p) => { p.swell(0, 0.6, 70, 1500, 0.9); braam(p, 0.5, 2.2, n(-12), 0.7); for (const k of [12, 15, 19]) p.choir(0.5, 2.3, n(k), 0.6, 0.3); taiko(p, 0.5, 1, 46); }, 0.9, 1, 0.5, 0.36],
  absorb: [1.5, (p) => p.swell(0, 0.7, 300, 9000, 0.8).sub(0.66, 0.6, 180, 44, 1).metal(0.66, 0.8, 1175, 0.2).choir(0.6, 0.9, n(31), 0.5, 0.05), 0.68, 1, 0.36],
  pour: [2, (p) => { p.wind(0, 0.6, 180, 3800, 0.8, { q: 0.9, at: 0.6 }); boom(p, 0.4, 0.9, 1.4); chord(p, 0.4, 1.3, [n(12), n(19), n(24)], 0.34, { bright: 8 }); }, 0.8, 1, 0.36, 0.2],
  // 손에 쥐는 것들
  forge: [1.5, (p) => { for (const [t, v] of [[0, 0.8], [0.24, 1]]) p.snap(t, v, 7800).metal(t, 1.1, 1240, 0.4 * v, [1, 1.51, 2.24, 3.4, 4.9, 6.3]).sub(t, 0.3, 230, 62, 0.8 * v).grit(t + 0.02, 0.4, 12, 4200, 11000, 0.3 * v); }, 0.8, 2, 0.24],
  loot: [0.8, (p) => { for (const [i, k] of [36, 43].entries()) p.metal(i * 0.07, 0.6, n(k), 0.3, [1, 2, 3.01, 4.2]); p.snap(0, 0.3).sub(0, 0.16, 170, 80, 0.5); }, 0.42, 2, 0.2],
  scoop: [0.5, (p, i) => p.metal(0, 0.42, n([36, 40, 43][i]), 0.34, [1, 2.01, 3.02]).wind(0, 0.12, 2200, 5200, 0.3, { q: 1.4 }), 0.34, 3, 0.16],
  heal: [1.7, (p) => { for (const k of [24, 28, 31]) p.choir(0, 1.6, n(k), 0.5, 0.2); p.wind(0, 1.2, 2600, 9000, 0.3, { q: 0.8, at: 0.3 }).sub(0, 0.7, 90, 60, 0.4); }, 0.5, 1, 0.42],
  ui: [0.13, (p) => p.snap(0, 0.4, 4200).sub(0, 0.1, 260, 120, 0.7, { drop: 0.2, fold: 1 }), 0.26, 1, 0.02],
  warn: [0.9, (p) => { braam(p, 0, 0.75, n(-5), 0.7); p.sub(0, 0.5, 90, 40, 0.8); }, 0.6, 1, 0.24],
  // 악기: 파일을 받지 못했을 때 흐르는 음악이 쓴다
  i_taiko: [0.9, (p) => taiko(p, 0, 1), 0.9, 1, 0.3], i_low: [4.6, (p) => p.brass(0, 4.6, D, 1, { bright: 5, rise: 0.12, hold: 0.7, voices: 6 }), 0.5, 1, 0.3], i_str: [4.6, (p) => p.brass(0, 4.6, D * 4, 1, { bright: 5, rise: 0.3, hold: 0.6, voices: 7, wide: 0.012, vib: 0.004 }), 0.4, 1, 0.5], i_stab: [0.34, (p) => p.brass(0, 0.32, D * 2, 1, { bright: 12, rise: 0.012, hold: 0.2, voices: 5 }), 0.5, 1, 0.3], i_cho: [4.6, (p) => p.choir(0, 4.6, D * 4, 1, 0.5), 0.4, 1, 0.6],
};
/** 파형 하나를 굽는다. 작은 스피커에서도 힘이 남도록 낮은 소리를 조금 덜고 배음을 얹은 뒤, 귀에 들리는 크기를 소리책의 값에 맞춘다 */
export function bake(name, i = 0) { const [d, make, vol] = BOOK[name], p = new Pot(d, seeded(name + i)); make(p, i); const b = p.b, N = b.length, dc = Math.exp(-TAU * 28 / SR), sh = 1 - Math.exp(-TAU * 170 / SR); let x1 = 0, y1 = 0, lo = 0, top = 1e-6; for (let j = 0; j < N; j++) { const y = b[j] - x1 + dc * y1; x1 = b[j]; y1 = y; lo += sh * (y - lo); b[j] = y - lo * 0.5; const a = Math.abs(b[j]); if (a > top) top = a; }
  const k = 2.6 / top, hp = 1 - Math.exp(-TAU * 320 / SR), wn = Math.exp(-1 / (0.12 * SR)); let h = 0, e = 0, loud = 1e-9; for (let j = 0; j < N; j++) { b[j] = Math.tanh(b[j] * k); h += hp * (b[j] - h); const q = b[j] - h; e = e * wn + q * q * (1 - wn); if (e > loud) loud = e; }
  const g = vol * 0.21 / Math.sqrt(loud), end = 0.03 * SR; for (let j = 0; j < N; j++) { const y = b[j] * g, a = Math.abs(y); b[j] = (a < 0.6 ? y : Math.sign(y) * (0.6 + 0.38 * Math.tanh((a - 0.6) / 0.38))) * Math.min(1, (N - 1 - j) / end); } return b; }
/** 큰 홀의 울림 두 갈래. 처음 몇 번은 벽에 부딪혀 돌아오고, 그 뒤로 어둡게 잦아든다 */
export function hall(d = 2.4, sr = SR) { return ['L', 'R'].map((s) => { const r = seeded('hall' + s), b = new Float32Array(Math.ceil(d * sr)); let lo = 0; for (let i = 0; i < b.length; i++) { const u = i / b.length, k = 1 - Math.exp(-TAU * (7200 * (1 - u) ** 2 + 500) / sr); lo += k * (r() * 2 - 1 - lo); b[i] = lo * Math.exp(-6.2 * u) * Math.min(1, i / (0.018 * sr)); } for (let j = 0; j < 9; j++) b[Math.floor((0.011 + r() * 0.07) * sr)] += (r() < 0.5 ? -1 : 1) * 0.5 / (1 + j * 0.3); return b; }); }
/** 놀이의 사건을 소리책의 이름으로 */
export const nameOf = (k, e) => (k === 'cast' ? (BOOK['cast_' + e] ? 'cast_' + e : 'cast') : k === 'fx' ? (BOOK['fx_' + e] ? 'fx_' + e : null) : BOOK[k] && !/^(i_|fx_|cast_)/.test(k) ? k : null);
