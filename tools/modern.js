// 현세계 사람과 기계의 모습. bake.js 가 읽어 함께 굽는다.
// 헌터 몸(hx_*)은 머리 없이 굽는다: 화면에서 강호 주인공의 머리를 얹으므로(src/gfx/hunter.js) 얼굴이 바뀌면 저절로 따라간다.
// AC 로 칠한 곳은 화면에서 문파의 빛깔로 물든다.
const AC = 0xff00ff, skin = { Skin: 0xf2c9a8 }, mskin = { Skin: 0xe8b894 };
/** 후드티의 모자, 끈, 앞주머니 */
const hood = (K, B, c) => { K.lathe({ at: [0, 1.490, 0.018], prof: [[0.112, -0.030], [0.128, 0.000], [0.118, 0.034], [0.088, 0.040], [0.076, 0.010]], c, bone: 'Chest', n: 22 }); K.ball({ at: [0, 1.445, -0.078], r: [0.112, 0.080, 0.030], c, bone: 'Chest' }); for (const s of [1, -1]) K.tube({ pts: [[s * 0.036, 1.462, K.hit(s * 0.036, 1.455) + 0.012], [s * 0.040, 1.41, K.hit(s * 0.040, 1.41) + 0.008], [s * 0.042, 1.345, K.hit(s * 0.042, 1.345) + 0.007]], r: 0.0042, c: AC, w: () => [[B('Chest'), 1]], n: 5, sides: 6 }); };
/** 가죽 재킷의 세운 깃과 지퍼 줄 */
const zip = (K, B) => { for (const s of [1, -1]) K.ribbon({ pts: [[s * 0.070, 1.490, K.hit(s * 0.070, 1.470) + 0.006], [s * 0.052, 1.40, K.hit(s * 0.052, 1.40) + 0.006], [s * 0.022, 1.27, K.hit(s * 0.022, 1.27) + 0.006]], wide: 0.010, c: AC, w: () => [[B('Chest'), 1]], f: () => 0, n: 8 }); };
/** 깃에 꽂은 문파 빛깔의 작은 핀 */
const pin = (K, y = 1.37) => K.ball({ at: [0.072, y, K.hit(0.072, y) + 0.004], r: [0.011, 0.011, 0.005], c: AC, bone: 'Chest' });
export function hunters() {
  return {
    // 주인공은 캐주얼: 후드티와 청바지, 셔츠를 걸친 흰 티, 가죽 재킷. 망토도 긴 자락도 없다
    // 여자: 견습, 정예, 정점
    hx_w1: { fem: 1, parts: [['Body', 'Casual', { White: 0xf3f1ec, ...skin }], ['Legs', 'Casual', { Orange: 0x3b5578 }], ['Feet', 'Casual', { Grey: 0xf0f1f4, ...skin }]], dress: (K) => { pin(K); } },
    hx_w2: { fem: 1, parts: [['Body', 'Suit', { Black: 0x9fb4c8, White: 0xf6f6f4, ...skin }], ['Legs', 'Casual', { Orange: 0x2c3e5a }], ['Feet', 'Casual', { Grey: 0xf0f1f4, ...skin }]], dress: (K) => { pin(K); } },
    hx_w3: { fem: 1, parts: [['Body', 'Suit', { Black: 0x1d1f26, White: 0xf3f3f1, ...skin }], ['Legs', 'Casual', { Orange: 0x2a3446 }], ['Feet', 'Casual', { Grey: 0xf0f1f4, ...skin }]], dress: (K, J, B) => { zip(K, B); } },
    // 남자
    hx_m1: { men: 1, parts: [['Body', 'Casual', { Purple: 0x9aa1ab, ...mskin }], ['Legs', 'Casual2', { LightBlue: 0x34507a }], ['Feet', 'Casual', { Purple: 0xf0f1f4, White: 0xd4d8de }]], dress: (K, J, B) => { hood(K, B, 0x9aa1ab); } },
    hx_m2: { men: 1, parts: [['Body', 'Adventurer', { Green: 0x2f4666, LightGreen: 0xf1f1ee, ...mskin }, (m, p) => m === 'Skin' && p.y > 1.42 && p.z < 0.02 && Math.abs(p.x) < 0.2], ['Legs', 'Casual2', { LightBlue: 0x23262e }], ['Feet', 'Casual', { Purple: 0xf0f1f4, White: 0xd4d8de }]], dress: (K) => { pin(K); } },
    hx_m3: { men: 1, parts: [['Body', 'Suit', { Suit: 0x1b1d23, White: 0xf2f2f0, Tie: 0xf2f2f0, ...mskin }], ['Legs', 'Casual2', { LightBlue: 0x2f4a72 }], ['Feet', 'Casual', { Purple: 0xf0f1f4, White: 0xd4d8de }]], dress: (K, J, B) => { zip(K, B); } },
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
