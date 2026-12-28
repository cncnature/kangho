// 현세계 사람과 기계의 모습. bake.js 가 읽어 함께 굽는다.
// 헌터 몸(hx_*)은 머리 없이 굽는다: 화면에서 강호 주인공의 머리를 얹으므로(src/gfx/hunter.js) 얼굴이 바뀌면 저절로 따라간다.
// AC 로 칠한 곳은 화면에서 문파의 빛깔로 물든다.
const AC = 0xff00ff, skin = { Skin: 0xf2c9a8 }, mskin = { Skin: 0xe8b894 };
const cuff = (K, J, B, c, trim) => { for (const s of [1, -1]) { const S = s > 0 ? 'L' : 'R', p = J('LowerArm' + S); K.tube({ pts: [[s * 0.42, p.y, p.z + 0.010], [s * 0.48, p.y, p.z + 0.016], [s * 0.545, p.y, p.z + 0.024]], r: (t) => 0.058 - 0.010 * t, c, c2: trim, w: () => [[B('LowerArm' + S), 1]], n: 4, sides: 10 }); } };
/** 허벅지 띠와 주머니 */
const strap = (K, J, side, c, y = 0.76) => { const S = side > 0 ? 'L' : 'R', x = side * 0.098; K.lathe({ at: [x, y, 0.052], prof: [[0.088, -0.020], [0.092, 0], [0.090, 0.020]], c, bone: 'UpperLeg' + S, n: 14 }); K.ball({ at: [x + side * 0.088, y - 0.03, 0.055], r: [0.026, 0.055, 0.042], c: 0x20242c, bone: 'UpperLeg' + S }); };
/** 가슴의 등급 휘장과 등 뒤의 빛줄 */
const badge = (K, y = 1.36) => { K.ball({ at: [0.062, y, K.hit(0.062, y) + 0.004], r: [0.020, 0.026, 0.006], c: AC, bone: 'Chest' }); };
const spine = (K) => K.ribbon({ pts: [[0, 1.46, -0.088], [0, 1.30, -0.098], [0, 1.12, -0.074]], wide: 0.022, c: AC, f: () => 0, w: (t) => [[2, t], [3, 1 - t]], n: 6 });
const coat = (K, { c, c2 = c, y0 = 1.10, y1 = 0.24, r0, r1 = [0.29, 0.27], slit = 0.5 }) => { K.skirt({ y0, y1, r0, r1, c, c2, trim: AC, slit, bulge: 0.3, m: 9 }); K.skirt({ y0: y0 + 0.004, y1: y1 + 0.02, r0: r0.map((v) => v * 0.985), r1: r1.map((v) => v * 0.965), c: 0x14161c, slit, bulge: 0.3, m: 9 }); };
/** 곧게 떨어지는 외투 자락. 도포처럼 퍼지지 않고 앞만 조금 트인다 */
const long = (K, { c, y0 = 1.08, y1, r0, r1, bulge = 0.5 }) => { K.skirt({ y0, y1, r0, r1, c, slit: 0.16, bulge, m: 9 }); K.skirt({ y0: y0 + 0.003, y1: y1 + 0.012, r0: r0.map((v) => v * 0.94), r1: r1.map((v) => v * 0.94), c: 0x0b0c10, slit: 0.16, bulge, m: 9 }); };
/** 목을 덮는 얇은 니트 깃 */
const neck = (K, c) => K.lathe({ at: [0, 1.497, 0.036], prof: [[0.074, -0.03], [0.069, 0.01], [0.064, 0.048], [0.060, 0.050]], c, bone: 'Neck', n: 18 });
/** 깃에 꽂은 문파 빛깔의 작은 핀 */
const pin = (K, y = 1.37) => K.ball({ at: [0.072, y, K.hit(0.072, y) + 0.004], r: [0.011, 0.011, 0.005], c: AC, bone: 'Chest' });
const collarUp = (K, c) => K.lathe({ at: [0, 1.500, 0.040], prof: [[0.100, -0.03], [0.108, 0.01], [0.098, 0.060], [0.092, 0.062]], c, bone: 'Chest', n: 20 });
export function hunters() {
  return {
    // 여자: 견습, 정예, 정점
    hx_w1: { fem: 1, parts: [['Body', 'Suit', { Black: 0xe9e4da, White: 0x20242c, ...skin }], ['Legs', 'Suit', { Black: 0x20242e }], ['Feet', 'Suit', { Black: 0x15181f, ...skin }]], dress: (K) => { pin(K); } },
    hx_w2: { fem: 1, parts: [['Body', 'Suit', { Black: 0x4a5266, White: 0xf2f3f6, ...skin }], ['Legs', 'Suit', { Black: 0x4a5266 }], ['Feet', 'Suit', { Black: 0x101318, ...skin }]], dress: (K) => { K.band({ y: 1.085, h: 0.03, c: 0x15181f, trim: AC, r: [0.152, 0.124] }); pin(K); } },
    hx_w3: { fem: 1, parts: [['Body', 'Suit', { Black: 0xb08e66, White: 0x17191f, ...skin }], ['Legs', 'Suit', { Black: 0x1b1d24 }], ['Feet', 'Suit', { Black: 0x0d0f13, ...skin }]], dress: (K) => { long(K, { c: 0xb08e66, y1: 0.44, r0: [0.166, 0.138], r1: [0.292, 0.272] }); K.band({ y: 1.085, h: 0.035, c: 0x0d0f13, trim: AC, r: [0.150, 0.122] }); neck(K, 0x17191f); pin(K); } },
    // 남자
    hx_m1: { men: 1, parts: [['Body', 'Suit', { Suit: 0x2b3a55, White: 0xf4f5f7, Tie: 0xf4f5f7, ...mskin }], ['Legs', 'Suit', { Suit: 0x2a2d35 }], ['Feet', 'Casual', { Purple: 0xf0f1f4, White: 0xd4d8de }]], dress: (K) => { pin(K); } },
    hx_m2: { men: 1, parts: [['Body', 'Suit', { Suit: 0x434a5a, White: 0xf4f5f7, Tie: AC, ...mskin }], ['Legs', 'Suit', { Suit: 0x434a5a }], ['Feet', 'Suit', { Black: 0x0f1115 }]], dress: (K) => { pin(K); } },
    hx_m3: { men: 1, parts: [['Body', 'Suit', { Suit: 0xb08e66, White: 0x17191f, Tie: 0x17191f, ...mskin }], ['Legs', 'Suit', { Suit: 0x1b1d24 }], ['Feet', 'Suit', { Black: 0x0c0e12 }]], dress: (K) => { long(K, { c: 0xb08e66, y1: 0.42, r0: [0.176, 0.146], r1: [0.272, 0.244] }); neck(K, 0x17191f); pin(K); } },
    // 서울 사람들의 몸: 조사관, 연구원, 공방 주인
    hx_suit: { fem: 1, parts: [['Body', 'Suit', { Black: 0x26304a, White: 0xf0f2f6, ...skin }], ['Legs', 'Suit', { Black: 0x222a40 }], ['Feet', 'Suit', { Black: 0x15181f, ...skin }]], dress: (K) => { K.ball({ at: [0.066, 1.33, K.hit(0.066, 1.33) + 0.005], r: [0.022, 0.030, 0.006], c: 0x58c8ff, bone: 'Chest' }); } },
    hx_lab: { fem: 1, parts: [['Body', 'Suit', { Black: 0xf4f6f8, White: 0x7fd0d8, ...skin }], ['Legs', 'Suit', { Black: 0x39424f }], ['Feet', 'Suit', { Black: 0x2a303c, ...skin }]], dress: (K) => { K.skirt({ y0: 1.10, y1: 0.58, r0: [0.158, 0.128], r1: [0.24, 0.22], c: 0xf4f6f8, c2: 0xdfe5ea, slit: 0.34, m: 7 }); } },
    hx_work: { fem: 1, parts: [['Body', 'Worker', { Worker_Vest: 0xe07a2a, Worker_Yellow: 0xf0d040, White: 0xd8dce2, ...skin }], ['Legs', 'Worker', { Brown_02: 0x4a5260, Brown2: 0x2f3540 }], ['Feet', 'Worker', { Black: 0x1b1e25, ...skin }]], dress: (K) => { K.band({ y: 1.05, h: 0.06, c: 0x5a3a24, trim: 0xb9803a }); } },
    // 거리를 걷는 사람들
    civ_w1: { parts: [['Head', 'Casual', { Hair_Blond: 0x2a2020, Hair_Brown: 0x2a2020, Brown: 0x2a1a18, ...skin }], ['Body', 'Casual', { White: 0xe9dfd2, ...skin }], ['Legs', 'Casual', { Orange: 0x3f5878 }], ['Feet', 'Casual', { Grey: 0xe8e8ec, ...skin }]], lod: 2400 },
    civ_w2: { parts: [['Head', 'Suit', { Hair_Blond: 0x3a2418, Hair_Brown: 0x3a2418, Brown: 0x2a1a18, ...skin }], ['Body', 'Suit', { Black: 0x8a4a5a, White: 0xf4ece4, ...skin }], ['Legs', 'Suit', { Black: 0x2a2c34 }], ['Feet', 'Suit', { Black: 0x1a1a1e, ...skin }]], lod: 2400 },
    civ_m1: { men: 1, parts: [['Head', 'Casual2', { Hair: 0x1c1a1e, Eyebrows: 0x1c1a1e, ...mskin, Skin_Darker: 0xd8a884 }], ['Body', 'Casual', { Purple: 0x3f6a5a, ...mskin }], ['Legs', 'Casual', { LightBlue: 0x343c4c, ...mskin }], ['Feet', 'Casual', { Purple: 0xd8dce2, White: 0xf4f4f6 }]], lod: 2400 },
    civ_m2: { men: 1, parts: [['Head', 'Suit', { Hair: 0x1c1a1e, Eyebrows: 0x1c1a1e, ...mskin }], ['Body', 'Suit', { Suit: 0x39424f, White: 0xf0f2f6, Tie: 0x9a2f3a, ...mskin }], ['Legs', 'Suit', { Suit: 0x39424f }], ['Feet', 'Suit', { Black: 0x17171a }]], lod: 2400 } };
}
/** 탑이 만든 기계 병기 (Quaternius 의 Cyberpunk Game Kit, Animated Mech Pack. CC0) */
export function machines(QS) {
  const cy = (n, h, o = {}) => ({ file: QS + 'cyberpunk_pack/' + n + '.glb', h, lod: 2600, clips: [['idle', 'Idle', { loop: 1 }], ['run', 'Run', { loop: 1 }], ['attack', 'Attack'], ['death', o.dead ?? 'Death']] });
  const mech = (n, h) => ({ file: QS + 'mech_pack/' + n + '.glb', h, lod: 9000, clips: [['idle', 'Idle', { loop: 1 }], ['run', 'Run', { loop: 1 }], ['attack', 'SwordSlash'], ['slam', 'Punch'], ['raise', 'Shoot'], ['slash', 'Kick'], ['death', 'Death'], ['hit', 'HitRecieve_1']] });
  return { bot_walk: cy('Enemy_2Legs', 1.5), bot_fly: cy('Enemy_Flying', 1.0, { dead: 'Dead' }), bot_big: cy('Enemy_Large', 2.1), mech_a: mech('George', 3.0), mech_b: mech('Leela', 3.0), mech_c: mech('Mike', 3.0), mech_d: mech('Stan', 3.0) };
}
