// 2부 「열일곱 하늘」: 세계의 탑 원정, 다른 차원의 침공, 다른 문파를 고른 나, 이계 천마.
// 고르지 않은 문파 하나하나가 다른 하늘이다. 그 하늘의 나는 이계 천마에게 붙들려 적으로 오고, 내가 그 문파도 실제로 키웠으면 그 캐릭터가 함께 싸우러 온다.
// 저장하는 것은 모두 g.tower 안에 있다. tower.js 를 불러오지 않아야 서로 물리지 않는다.
import { FOES, ZONES } from './data.js'; import { SECTS, SECT_IDS } from './sects.js'; import { heroName } from './who.js'; import { WORLDS, SKY } from './more/worlds.js'; import { warOf } from './guild.js'; import { press, WAR } from './god.js';
const TAU = Math.PI * 2, hyp = Math.hypot;
export { SKY };
export const realmFresh = () => ({ wd: {}, sky: {}, laws: [], law: null, mate: null, raid: null });

// ── 나오는 것
const KIND = { b: { hp: 1.05, atk: 1.05, sp: 5.2, r: 1.8 }, f: { hp: 0.85, atk: 0.95, sp: 5.4, r: 1.7, float: 0.8 }, h: { hp: 2.6, atk: 1.5, sp: 4.0, r: 2.3 } };
const foe = (id, n, m, e, k, tint, s, o = {}) => { FOES['wd_' + id] = { n, m, e, clip: 'attack', ...KIND[k], tint, ...(s ? { s } : {}), ...o }; return 'wd_' + id; };
const lord = (id, n, m, e, hp, s, r, moves, o = {}) => { FOES['wd_' + id] = { n, m, e, boss: 1, hp, atk: 2.5, sp: 5.2, r, clip: 'attack', s, moves, ...o }; return 'wd_' + id; };

/** 세계의 S급. 원정지에서는 그곳 사람이 함께 싸우고, 도운 뒤에는 어디든 부를 수 있다 */
export const ALLIES = {
  rin: { n: '하야세 린', t: '도쿄의 S급, 번개창', m: 'hx_w2+yahui#3a7aff', p: 'w_tokyo', old: 'yahui', c: 0x6ab0ff, sk: 'cloud2' }, naila: { n: '나일라 사미르', t: '카이로의 S급, 모래 쌍검', m: 'hx_w3+saran#e8b84a', p: 'w_cairo', old: 'saran', c: 0xffc860, sk: 'sun2' },
  elodie: { n: '엘로디 마르셀', t: '파리의 S급, 유리 장미', m: 'hx_w3+jeokwol#d8344a', p: 'w_paris', old: 'jeokwol', c: 0xff7a9a, sk: 'plum2' }, luiza: { n: '루이자 코스타', t: '리우의 S급, 덩굴 주먹', m: 'hx_w1+captain#3aa85a', p: 'w_rio', old: 'captain', c: 0x7ae06a, sk: 'seven2' },
  maddie: { n: '매디슨 리드', t: '뉴욕의 S급, 푸른 라이플', m: 'hx_w2+baekgol#4a6aff', p: 'w_york', old: 'baekgol', c: 0x5ac8ff, sk: 'song2', far: 1 }, sigrun: { n: '시그룬', t: '레이캬비크의 S급, 오로라 방패', m: 'hx_w3+seolha#5affc8', p: 'w_ice', old: 'seolha', c: 0x7affd8, sk: 'heavy2' },
  lead: { n: '홍련', t: '첫 토벌대 부대장, 객잔 주인', m: 'hx_suit+inn', p: 'f_guide', old: 'f_guide', c: 0xff7a50, sk: 'blood2' } };

for (const a of Object.values(ALLIES)) a.pic = a.p;

/** 하늘의 법. 그 탑 안에서는 모두를 누르고, 깨고 나면 뒤집어 입는다. b 는 입었을 때의 힘 */
export const LAWS = {
  flip: { n: '거꾸로 선 법', i: '적은 다칠수록 세게 때린다', d: '내가 다칠수록 공격력이 오른다 (최대 +25%)', b: { rage: 0.25 }, c: 0x6ab0ff },
  sand: { n: '모래시계의 법', i: '적이 여섯 걸음 빨라졌다가 여섯 걸음 느려진다', d: '열둘을 셀 때마다 셋 동안 적이 절반으로 느려진다', b: {}, c: 0xffc860 },
  glass: { n: '유리 장미의 법', i: '주는 피해도 받는 피해도 모두 두 배', d: '주는 피해만 12% 오른다', b: { atk: 0.12 }, c: 0xff7a9a },
  moss: { n: '먹고 피는 법', i: '적이 쓰러진 자리에 꽃이 피었다가 터진다', d: '적이 쓰러진 자리의 꽃이 다른 적을 친다', b: {}, c: 0x7ae06a },
  eye: { n: '천 개의 창의 법', i: '한자리에 머물면 창문이 쏜다', d: '다섯을 셀 때마다 창문이 적이 몰린 곳을 쏜다', b: {}, c: 0x5ac8ff },
  halo: { n: '오로라의 법', i: '오로라가 내려앉은 자리에서는 세고, 밖에서는 약하다', d: '내공 회복 +40%, 무공 재사용 시간 -8%', b: { mpr: 0.4, cdr: 0.08 }, c: 0x7affd8 },
  mute: { n: '말 없는 법', i: '무공이 느리게 돌아오고, 맨 공격은 갑절로 세다', d: '공격 속도 +12%, 이동 속도 +8%', b: { haste: 0.12, move: 0.08 }, c: 0xd8e8ff } };

// ── 곳. gate: 열리는 탑의 층, rank: 필요한 헌터 등급의 번호. 앞의 곳을 끝내야 다음이 열린다
const CITY = [
  ['tokyo', 30, 0, '도쿄', '거꾸로 선 탑', 'rin', 'flip', [139.7, 35.7], ['maze', 3], [foe('lamp', '꺼지지 않는 등불', 'skull', 'fire', 'f', [1.2, 0.8, 1.3], 1.2), foe('commute', '거꾸로 걷는 통근객', 'jiangshi', 'yin', 'b', [0.7, 0.8, 1.3], 0, { clip: 'raise', hop: 1 }), foe('signfox', '간판 위의 여우', 'fox', 'fire', 'h', [1.2, 0.7, 1.2], 1.7)], lord('l_tokyo', '천장에 사는 도깨비', 'dokkaebi', 'fire', 190, 2.4, 1.7, ['leap', 'fan', 'graves'], { tint: [0.8, 0.7, 1.5] })],
  ['cairo', 40, 0, '카이로', '모래시계 탑', 'naila', 'sand', [31.2, 30.0], ['hold', 45], [foe('hour', '모래시계 병사', 'terra', 'fist', 'b', [1.2, 1.0, 0.7], 0, { clip: 'stab', r: 2.5 }), foe('scarab', '태엽 풍뎅이', 'bee', 'venom', 'f', [1.2, 0.9, 0.4]), foe('statue', '깨어난 석상', 'cyclops', 'fist', 'h', [1.2, 1.0, 0.75])], lord('l_cairo', '멈춘 시간의 왕', 'terra', 'fist', 205, 2.2, 2.4, ['fan', 'beam', 'leap', 'call'], { clip: 'stab', tint: [1.3, 1.05, 0.6] })],
  ['paris', 50, 0, '파리', '유리 장미 탑', 'elodie', 'glass', [2.3, 48.9], ['link', 4], [foe('rose', '걷는 유리 장미', 'mushroom', 'venom', 'b', [1.4, 0.6, 0.8]), foe('shard', '날아다니는 조각', 'bat', 'blade', 'f', [1.1, 0.9, 1.4]), foe('deer', '유리 사슴', 'stag', 'blade', 'h', [1.2, 0.95, 1.3], 1.2)], lord('l_paris', '장미 뿔의 짐승', 'stag', 'blade', 215, 2.3, 2.0, ['leap', 'fan', 'orbs', 'graves'], { tint: [1.5, 0.6, 0.9] })],
  ['rio', 55, 0, '리우', '숲을 먹는 탑', 'luiza', 'moss', [-43.2, -22.9], ['slay', 120], [foe('root', '뿌리 뱀', 'snake', 'venom', 'b', [0.8, 1.2, 0.6]), foe('vine', '덩굴벌', 'bee', 'venom', 'f', [0.9, 1.3, 0.6]), foe('tree', '걷는 나무', 'treant', 'venom', 'h', [0.8, 1.2, 0.7])], lord('l_rio', '비를 마신 뿌리', 'treant', 'venom', 225, 2.2, 2.2, ['graves', 'call', 'fan', 'leap'], { tint: [0.7, 1.4, 0.7] })],
  ['york', 70, 0, '뉴욕', '천 개의 창', 'maddie', 'eye', [-74.0, 40.7], ['maze', 3], [foe('clerk', '퇴근 못 한 사람', 'agent', 'fist', 'b', [0.8, 0.9, 1.2], 0, { clip: 'chop' }), foe('pane', '창밖의 감시자', 'bot_fly', 'yin', 'f', [0.7, 0.9, 1.4], 0, { float: 1.1 }), foe('fire', '비상계단 거미', 'spider', 'venom', 'h', [0.7, 0.7, 1.0], 1.8)], lord('l_york', '하나가 된 천 개의 눈', 'cthulhu', 'yin', 240, 2.8, 1.7, ['orbs', 'beam', 'graves', 'call'], { tint: [0.6, 0.8, 1.5], float: 0.6 })],
  ['ice', 80, 0, '레이캬비크', '오로라를 묶은 탑', 'sigrun', 'halo', [-21.9, 64.1], ['hold', 50], [foe('sled', '주인 잃은 썰매견', 'husky', 'yin', 'b', [0.8, 1.2, 1.2]), foe('ribbon', '오로라 조각', 'bat', 'yin', 'f', [0.6, 1.5, 1.2]), foe('berg', '빙하 설인', 'yeti', 'yin', 'h', [0.75, 1.1, 1.3], 1.15)], lord('l_ice', '빛을 감은 이무기', 'dragon', 'yin', 255, 3.0, 1.6, ['beam', 'orbs', 'graves', 'leap'], { tint: [0.6, 1.6, 1.2], float: 0.8 })],
  ['polar', 95, 6, '남극', '말 없는 탑', 'lead', 'mute', [20, -76], ['maze', 3], [foe('lostman', '말을 잃은 대원', 'soldier', 'yin', 'b', [0.8, 0.95, 1.3], 0, { clip: 'chop' }), foe('hush', '소리 없는 것', 'ghost', 'yin', 'f', [0.8, 1.0, 1.3]), foe('bird', '지나치게 큰 펭귄', 'penguin', 'yin', 'h', [0.9, 1.0, 1.2], 2.0)], lord('l_polar', '침묵', 'tall', 'yin', 280, 2.1, 2.0, ['graves', 'beam', 'orbs', 'call'], { tint: [0.6, 0.7, 1.1] })]];
/** 쳐들어오는 하늘들. 모두 이미 먹힌 곳에서 쫓겨 온 이들이다 */
export const UNIS = {
  steel: ['강철천', [foe('gear', '톱니 보병', 'bot_walk', 'fist', 'b', [1.2, 0.9, 0.6]), foe('wing', '톱니 새', 'bot_fly', 'fire', 'f', [1.2, 0.9, 0.6], 0, { float: 1.1 }), foe('haul', '이삿짐 거인', 'bot_big', 'fist', 'h', [1.2, 0.9, 0.6])], lord('l_steel', '강철천의 집주인', 'mech_d', 'fire', 210, 1.8, 2.7, ['beam', 'leap', 'fan', 'call'], { tint: [1.3, 0.95, 0.6] })],
  deep: ['심해천', [foe('wade', '젖은 발소리', 'alien', 'yin', 'b', [0.5, 1.0, 1.5]), foe('jelly', '하늘을 헤엄치는 눈', 'cthulhu', 'yin', 'f', [0.6, 1.1, 1.4], 0.8), foe('claw', '닻을 문 집게', 'crab', 'fist', 'h', [0.5, 0.9, 1.5], 1.5)], lord('l_deep', '바다를 이고 온 자', 'cthulhu', 'yin', 230, 3.0, 1.7, ['orbs', 'graves', 'beam', 'call'], { tint: [0.4, 1.0, 1.6], float: 0.6 })],
  wyrm: ['용린천', [foe('scale', '비늘 사냥꾼', 'raptor', 'fist', 'b', [0.8, 1.2, 0.9], 0.8), foe('hatch', '날개 돋은 새끼', 'dragon', 'fire', 'f', [1.3, 0.9, 0.6]), foe('horn', '세 뿔 전차', 'tricera', 'fist', 'h', [0.8, 1.1, 0.9], 0.8)], lord('l_wyrm', '용린천의 마지막 왕', 'trex', 'fire', 250, 1.6, 3.2, ['leap', 'fan', 'beam', 'graves'], { tint: [0.8, 1.2, 1.0] })],
  ghost: ['백귀천', [foe('queue', '줄 선 백골', 'skeleton', 'fist', 'b', [0.9, 1.0, 1.4]), foe('wail', '이름 부르는 귀신', 'ghost', 'yin', 'f', [1.0, 0.8, 1.4]), foe('jailer', '뿔 달린 옥졸', 'demon', 'fire', 'h', [1.2, 0.7, 1.0], 1.4)], lord('l_ghost', '명부를 든 자', 'demon', 'yin', 270, 2.6, 1.7, ['graves', 'orbs', 'fan', 'call'], { tint: [0.7, 0.6, 1.4] })] };
const SIEGE = [['steel', 45, 0], ['deep', 60, 0], ['wyrm', 85, 6], ['ghost', 98, 6]];
lord('mask', '이계 천마', 'jin', 'yin', 330, 1.3, 3.0, ['leap', 'beam', 'fan', 'orbs', 'graves'], { clip: 'sliceD', sp: 6.6, atk: 2.8, tint: [0.75, 0.4, 0.6] }); lord('self', '문을 놓은 나', 'self', 'yin', 400, 1.3, 3.0, ['leap', 'beam', 'fan', 'orbs', 'graves', 'call'], { clip: 'sliceD', sp: 6.8, atk: 2.9, tint: [0.7, 0.55, 0.7] });
const RUIN = [foe('husk', '하늘 잃은 무사', 'cultist', 'blade', 'b', [0.8, 0.6, 0.9], 0, { clip: 'sliceD' }), foe('blank', '지워진 얼굴', 'ghost', 'yin', 'f', [0.9, 0.6, 1.1]), foe('stone', '무너진 산의 토용', 'terra', 'fist', 'h', [0.8, 0.65, 0.9], 1.4, { clip: 'stab' })];

export const CHAPS = [
  ...CITY.map(([id, gate, rank, n, ttl, ally, law, at, mid, foes, boss], i) => ({ id, k: 'tower', gate, rank, n, ttl, ally, law, at, foes, boss, zone: 'wd' + i, st: [['slay', 80, '진입'], [...mid, '탑의 속'], ['lord', 1, '탑의 주인'], ['gate', 1, '걸어 나온 나']] })),
  ...SIEGE.map(([id, gate, rank]) => ({ id, k: 'siege', gate, rank, n: '서울', ttl: `${UNIS[id][0]}의 침공`, foes: UNIS[id][1], boss: UNIS[id][2], zone: 'siege', at: [127, 37.5], st: [['guard', 45, '하늘못 지키기'], ['lord', 1, '넘어온 우두머리'], ['gate', 1, '길잡이가 된 나']] })),
].sort((a, b) => a.gate - b.gate);
CHAPS.push({ id: 'fall', k: 'fall', gate: 100, rank: 7, n: '무너진 강호', ttl: '이계 천마의 하늘', foes: RUIN, boss: 'wd_mask', zone: 'fall', st: [['slay', 90, '지워진 고향'], ['gate', 1, '같은 문파의 나'], ['lord', 1, '이계 천마'], ['lord', 1, '문을 놓은 나'], ['hold', 45, '이번에는 함께']] });
export const chap = (id) => CHAPS.find((c) => c.id === id);
CITY.forEach(([, , , n, ttl, , law], i) => { const c = CHAPS.find((x) => x.zone === 'wd' + i); ZONES['wd' + i] = { n: `${n}, ${ttl}`, sub: LAWS[law].i, lv: 0, R: 31, tower: 1, modern: 1, world: 1, theme: 'wd' + i, look: i + 10, foes: c.foes, boss: c.boss }; });
ZONES.siege = { n: '서울, 갈라진 하늘', sub: '하늘못이 하나라도 남으면 막을 수 있다', lv: 0, R: 33, tower: 1, modern: 1, world: 1, theme: 'siege', foes: UNIS.steel[1], boss: UNIS.steel[2] };
ZONES.fall = { n: '이계 천마의 하늘', sub: '문을 놓친 곳의 강호', lv: 0, R: 33, tower: 1, modern: 1, world: 1, theme: 'fall', look: 17, foes: RUIN, boss: 'wd_mask' };

// ── 다른 하늘의 나. 여자와 남자 모습을 모두 두고, 지금 주인공과 같은 쪽이 나온다
const DUSK = [0.62, 0.5, 0.78];
for (const s of SECT_IDS) for (const man of [0, 1]) { const m = s === 'gaebang' ? (man ? 'mhero2' : 'hero2') : (man ? 'm_' : 's_') + s; FOES[(man ? 'vm_' : 'vw_') + s] = { n: `${SKY[s][1]} ${heroName(s, man)}`, m, e: SECTS[s].e, boss: 1, hp: 170, atk: 2.5, sp: 6.4, r: 3.0, clip: 'sliceD', s: 1.18, moves: ['leap', 'fan', { fire: 'graves', yin: 'orbs', blade: 'beam', venom: 'graves', fist: 'leap' }[SECTS[s].e], 'beam'], tint: DUSK }; }
export const vil = (g, s) => (g.man ? 'vm_' : 'vw_') + s;
export const sectOf = (t) => (/^v[wm]_/.test(t) ? t.slice(3) : null);
/** 내가 고르지 않은 열여섯 문파를, 내 문파 다음부터 차례로 */
export const others = (g) => { const i = SECT_IDS.indexOf(g.sect); return SECT_IDS.map((_, k) => SECT_IDS[(i + 1 + k) % SECT_IDS.length]).slice(0, -1); };
/** 이야기의 곳마다 정해진 상대. 마지막 하늘에는 나와 같은 문파를 고른 내가 있다 */
export const foeSect = (g, id) => (id === 'fall' ? g.sect : others(g)[CHAPS.findIndex((c) => c.id === id)]);
/** 이야기의 곳에 배정되지 않아 탑과 침공에서 떠도는 하늘들 */
export const strays = (g) => others(g).slice(CHAPS.length - 1);
export const KINLV = 10;
/** 그 문파의 캐릭터를 실제로 키웠는가. g.kin 은 저장 칸에서 읽어 온다 */
export const kinOf = (g, s) => { const k = g.kin?.[s]; return s !== g.sect && k && k.lv >= KINLV ? k : null; };
/** 서울의 탑에 끼어드는 하늘: 31층부터 71층까지, 열 층마다 첫 층 */
export function prowler(g, n) { if (n < 31 || n > 71 || n % 10 !== 1 || !g.tower.wd?.tokyo) return null; const s = strays(g)[Math.floor(n / 10) - 3]; return s && !g.tower.sky[s] ? vil(g, s) : null; }

// ── 진행
const floorLv = (n) => Math.round(3 + n * 0.9);
export const stageAt = (g, id) => g.tower.wd[id] || 0, done = (g, id) => stageAt(g, id) >= chap(id).st.length;
/** 막혀 있으면 까닭, 갈 수 있으면 null */
export function shutWhy(g, id, ranks) { const T = g.tower, c = chap(id), i = CHAPS.indexOf(c); if (Math.max(T.top, T.best || 0) < c.gate) return `탑 ${c.gate}층을 깨면`; if (T.rank < c.rank) return `${ranks?.[c.rank]?.[0] ?? c.rank} 등급부터`; if (i && !done(g, CHAPS[i - 1].id)) return `${CHAPS[i - 1].n}의 일을 끝내면`; return null; }
/** 이야기가 기다리는 다음 곳 */
export const nextChap = (g) => { const c = CHAPS.find((x) => !done(g, x.id)); return c && !shutWhy(g, c.id) ? c : null; };
export function realmOf(g, id, s) { const c = chap(id), [kind, need, ttl] = c.st[s], first = s >= stageAt(g, id), lv = first ? Math.max(floorLv(c.gate), g.hero.lv - 2) : Math.max(3, g.hero.lv - 1), gate = kind === 'gate'; return { t: 'realm', c: id, s, kind, need, ttl, first, last: s === c.st.length - 1, lv, band: Math.min(9, Math.floor(lv / 10)), zone: c.zone, foes: c.foes, name: c.ttl, law: c.law || null, boss: gate ? vil(g, foeSect(g, id)) : kind === 'lord' ? (id === 'fall' && s === 3 ? 'wd_self' : c.boss) : null }; }
/** 하루 한 번의 침공. 아직 못 만난 하늘이 먼저 온다 */
export function raidOf(g, now, s = 0) { if (!done(g, 'steel')) return null; const k = [...now].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7), id = Object.keys(UNIS)[k % 4], left = strays(g).filter((x) => !g.tower.sky[x]), l = left.length ? left : others(g), got = g.tower.raid?.d === now, sect = (g.tower.raid?.s && g.tower.raid.d === now && g.tower.raid.s) || l[k % l.length], lv = Math.max(3, g.hero.lv - 1); return { t: 'realm', c: 'raid', s, uni: id, now, got, kind: s ? 'gate' : 'guard', need: s ? 1 : 40, ttl: s ? '길잡이가 된 나' : '하늘못 지키기', first: !got, last: s === 1, lv, band: Math.min(9, Math.floor(lv / 10)), zone: 'siege', foes: UNIS[id][1], name: `${UNIS[id][0]}의 침공`, law: null, sect, boss: s ? vil(g, sect) : null }; }
/** 이 일을 하는 동안 나올 모든 것. 화면이 모델을 미리 받는다 */
export function realmKinds(g, o) { if (o.c === 'raid') return [...o.foes, vil(g, o.sect)]; const c = chap(o.c); return [...new Set([...c.foes, ...c.st.map((_, s) => realmOf(g, o.c, s).boss).filter(Boolean)])]; }

// ── 힘
/** 하늘 하나를 꺾으면 조금, 그 하늘의 나와 함께 구하면 곱절. 열일곱을 다 채우면 하나 더 */
export function realmBuff(g) { const T = g.tower, o = {}, n = Object.values(T?.sky || {}).reduce((a, v) => a + v, 0); if (n) { o.atk = n * 0.004; o.hp = n * 0.004; } if (Object.keys(T?.sky || {}).length === SECT_IDS.length) { o.critd = 0.15; o.regen = 0.002; } for (const [k, v] of Object.entries(LAWS[T?.law]?.b || {})) o[k] = (o[k] || 0) + v; return o; }
export function wear(g, id) { const T = g.tower; if (id && !T.laws.includes(id)) return false; T.law = T.law === id ? null : id; g.fit(); return true; }
/** 만난 세계의 S급: 그곳의 일을 끝내면 어디든 함께 간다 */
export const mates = (g) => CHAPS.filter((c) => c.ally && done(g, c.id)).map((c) => c.ally);
export function call(g, id) { if (!mates(g).includes(id)) return false; g.tower.mate = g.tower.mate === id ? null : id; return true; }
const clip = ['sliceD', 'sliceH', 'spin'];
/** 원정과 침공에서만 함께 싸우는 이들. 자리 번호는 여섯부터 */
export function guests(g, o) {
  if (o?.t !== 'realm') return []; const c = chap(o.c), l = [], end = o.c === 'fall' && o.s === 4, add = (id, m) => { const a = ALLIES[id]; if (a && !l.some((x) => x.id === id)) l.push({ id, i: 6 + l.length, m, d: { n: a.n, pic: a.pic, c: a.c, star: 5, sk: a.sk, clip: a.far ? ['cast'] : clip, r: a.far ? 11 : 2.6, ranged: a.far, sp: 8.6 } }); };
  if (end) for (const id in ALLIES) add(id, 0.7); else { if (c?.ally) add(c.ally, 0.9); add(g.tower.mate, 0.7); }
  const kin = (s, k) => l.push({ id: 'kin_' + s, i: 6 + l.length, m: Math.max(0.4, Math.min(1.2, 0.3 + 0.8 * k.lv / g.hero.lv)), d: { n: `${SECTS[s].n} ${heroName(s, k.man)}`, pic: kinPic(s, k.man), c: SECTS[s].col, star: 5, sk: SECTS[s].sk[1], clip, r: 2.8, sp: 8.8 } });
  if (end) { for (const s of SECT_IDS) if (kinOf(g, s) && l.length < 11) kin(s, kinOf(g, s)); } else { const s = sectOf(o.boss || ''), k = s && kinOf(g, s); if (k) kin(s, k); }
  return l; }
const kinPic = (s, man) => (s === 'gaebang' ? (man ? 'mhero2' : 'hero2') : (man ? 'm_' : 's_') + s);
export const kinModel = (g, id) => { const s = id.slice(4), k = g.kin?.[s] ?? { man: 0 }; return `hx_${k.man ? 'm' : 'w'}3+${kinPic(s, k.man)}#${SECTS[s].col.toString(16)}`; };

// ── 싸움의 규칙 (World 에 섞는다)
export const Realm = {
  /** 하늘못 셋. 적의 절반쯤이 이것을 노린다 */
  setPins() { const max = 120 + this.g.hero.maxHp * 2.4; this.pins = [0, 1, 2].map((i) => { const a = i / 3 * TAU + Math.PI; return { i, n: '하늘못', x: Math.sin(a) * 8.5, z: Math.cos(a) * 8.5, hp: max, max, rad: 1.1 }; }); },
  startRealm(o) {
    this.fl.name = o.name; this.pins = []; this.still = 0; this.halo = null; this.law = o.law; if (o.kind === 'guard') this.setPins(); const g = this.g, T = g.tower, s = sectOf(o.boss || ''), k = s && kinOf(g, s); this.scene(o.c === 'raid' ? 'raid' : `w_${o.c}${o.s}`); if (s) { this.voice('v_' + s, o.boss, s); if (k && !T.seen['k_' + s]) this.voice('k_' + s, o.boss, s); } },
  /** 다른 하늘의 나와 나누는 말. 처음 만날 때 한 번 */
  voice(key, id, s) { const T = this.g.tower; if (T.seen[key]) return; T.seen[key] = 1; this.emit('say', { lines: WORLDS[key].map(([w, t]) => [w === 'vil' ? id : w === 'kin' ? 'kin_' + s : w, t]) }); },
  /** 한 하늘을 되찾았다. 그 하늘의 나와 함께였으면 구한 것이다 */
  free(t) { const g = this.g, T = g.tower, s = sectOf(t); if (!s) return null; const was = T.sky[s] || 0, now = kinOf(g, s) ? 2 : 1; if (now > was) { T.sky[s] = now; g.fit(); this.emit('sky', { s, now, n: Object.keys(T.sky).length, all: Object.keys(T.sky).length === SECT_IDS.length && !was }); } this.voice('u_' + s, t, s); return s; },
  endRealm(ok) {
    const g = this.g, T = g.tower, h = g.hero, f = this.fl; if (!ok) { this.emit('trial', { ok: false, t: 'realm' }); return this.startTrial({ ...f.o }); } f.st = 'done'; const boss = f.boss; this.boss = null; this.pins = []; this.openDoor(); this.free(boss || '');
    const raid = f.c === 'raid', first = f.first, k = f.kind === 'lord' || f.kind === 'gate' ? 2 : 1, e = { ok: true, t: 'realm', c: f.c, s: f.s, last: f.last, first, law: null, ally: null, ms: raid ? (f.last ? (first ? 12 + f.band : 2) : 0) : first ? (3 + f.band) * k : 1, x: this.door.x, z: this.door.z }; h.hp = h.maxHp; h.mp = h.maxMp; T.ms += e.ms; h.gold += e.gold = Math.round((200 + f.lv * 45) * k * (first ? 1 : 0.3)); const up = h.gain(Math.round((2 + f.lv * 1.2) * (first ? 30 : 10) * k));
    if (raid) { if (f.last && first) { T.raid = { d: f.now, s: f.sect }; T.extra += 1; h.stones += 3; } } else if (first) { T.wd[f.c] = f.s + 1; if (f.last) { const c = chap(f.c); h.stones += 8; g.free.hero = (g.free.hero || 0) + 1; if (c.law && !T.laws.includes(c.law)) { T.laws.push(e.law = c.law); T.law ??= c.law; } e.ally = c.ally || null; if (e.ally) T.mate ??= e.ally; if (c.k === 'fall') T.extra += 10; } }
    g.fit(); this.emit('trial', e); if (up) this.emit('level', { up }); if (f.last && !raid) this.scene('e_' + f.c); },
  /** 문으로 들어서면 이어지는 다음 단계. 끝났으면 null */
  after() { const f = this.fl; if (f?.trial === 'guild') return f.last ? null : warOf(this.g, f.w, f.i, f.s + 1); if (f?.trial !== 'realm' || f.last) return null; return f.c === 'raid' ? { ...raidOf(this.g, f.now, f.s + 1), sect: f.sect, boss: vil(this.g, f.sect) } : realmOf(this.g, f.c, f.s + 1); },
  /** 하늘못 지키기: 버티는 동안 하나라도 남아야 한다 */
  stepGuard(dt, live, cap) { const f = this.fl, r = this.g.rng, l = this.pins.filter((p) => p.hp > 0); for (const p of this.pins) if (p.hp <= 0 && !p.gone) { p.gone = 1; this.emit('pin', { x: p.x, z: p.z, left: l.length }); } if (!l.length) return this.endTrial(false); f.got = Math.min(f.need, f.t); if (f.got >= f.need) return this.clearFloor(); if (live < cap + 4 && (f.wave -= dt) <= 0) { f.wave = 0.26; const p = l[Math.floor(r() * l.length)], a = Math.atan2(p.x, p.z) + (r() - 0.5) * 2.4, d = 20 + r() * 6, o = this.spawn(this.kind(), Math.sin(a) * d, Math.cos(a) * d, { aggro: true, elite: r() < 0.05 }); if (r() < 0.45) o.tg = p; } },
  /** 층 한가운데로 걸어 들어오는 다른 하늘의 나 */
  stepProwl() { const f = this.fl; if (f.came || f.got < f.need * 0.4) return; f.came = 1; const P = this.P, a = this.g.rng() * TAU, b = this.spawn(f.prowl, P.x + Math.sin(a) * 9, P.z + Math.cos(a) * 9, { aggro: true, hpk: 0.55 }); this.bound(b); b.prowl = 1; b.born = 1; b.cd = 2; this.boss = b; this.emit('boss', { type: b.type, id: b.id, say: null, tower: f.n, prowl: 1 }); this.scene('prowl'); this.voice('v_' + sectOf(b.type), b.type, sectOf(b.type)); },
  prowlDown(f) { this.boss = null; this.slow = 1; this.emit('bossdown', { type: f.type, x: f.x, z: f.z }); this.g.tower.ms += 6; this.toss(f, 'stone', { n: 3 }); this.free(f.type); this.fl.prowl = null; },
  // ── 하늘의 법. law 는 탑이 누르는 법, worn 은 내가 뒤집어 입은 법
  give(f, src) { let m = (this.yoke ? press(this.yoke)[0] : 1) * (this.fl?.n >= WAR ? 1 + this.g.hero.aff('slay') : 1); if (this.law === 'glass') m *= 2; if (this.law === 'mute' && src === 'p') m *= 2; if (this.law === 'halo' && this.halo) m *= hyp(this.P.x - this.halo.x, this.P.z - this.halo.z) < this.halo.r ? 1.8 : 0.8; return m; },
  harm() { return (this.law === 'glass' ? 2 : 1) * (this.yoke ? press(this.yoke)[1] : 1) * (this.fl?.n >= WAR ? 1 / (1 + this.g.hero.aff('ward')) : 1); },
  /** 적이 쓰러진 자리에 피는 꽃 */
  bloom(f) { const r = this.g.rng; if (this.law === 'moss' && r() < 0.4 && !f.boss) { this.foeArea(f, { x: f.x, z: f.z, r: 2.4, delay: 1.1, mul: 0.8 }); this.emit('fx', { fx: 'cloud', x: f.x, z: f.z, r: 2, e: 'venom', life: 0.8, delay: 1.1, foe: 1 }); } else if (this.worn === 'moss' && r() < 0.2) { this.area({ x: f.x, z: f.z, r: 3, mul: 1.1, kb: 5, up: 3, e: 'venom', delay: 0.3 }); this.emit('fx', { fx: 'burst', x: f.x, z: f.z, r: 2.6, e: 'venom', delay: 0.3 }); } },
  stepLaw(dt) {
    const L = this.law, W = this.worn = this.g.tower.law, P = this.P; this.tempo = 1; if (!L && !W) return; const t = this.lawT = (this.lawT || 0) + dt, ph = t % 12;
    if (L === 'sand') this.tempo = ph < 6 ? 1.45 : 0.6; if (W === 'sand' && ph < 3) this.tempo *= 0.5;
    if (L === 'flip') for (const f of this.foes) if (f.st !== 'dead') { f.atk0 ??= f.atk; f.atk = f.atk0 * (2 - Math.max(0, f.hp / f.max)); }
    if (L === 'eye' && this.fl?.st === 'go') { const o = this.post ??= { x: P.x, z: P.z }; if (hyp(P.x - o.x, P.z - o.z) > 1.6) { o.x = P.x; o.z = P.z; this.still = 0; } else if ((this.still += dt) > 3) { this.still = 0; const f = this.foes.find((x) => x.st !== 'dead'); if (f) { this.foeArea(f, { x: P.x, z: P.z, r: 2.6, delay: 0.9, mul: 0.9 / f.d.atk }); this.emit('fx', { fx: 'strike', x: P.x, z: P.z, delay: 0.9 }); } } }
    if (W === 'eye' && Math.floor(t / 5) !== Math.floor((t - dt) / 5)) { const c = this.crowded(14, 5); if (c) this.lightning({ x: c.x, z: c.z }, 6, 1.8, LAWS.eye.c, 's'); }
    if (L === 'halo' && (!this.halo || (this.halo.t -= dt) <= 0)) { const a = this.g.rng() * TAU, d = 5 + this.g.rng() * 5; const h = this.halo = { x: P.x + Math.sin(a) * d, z: P.z + Math.cos(a) * d, r: 6, t: 11 }, q = hyp(h.x, h.z), m = this.z.R - 7; if (q > m) { h.x *= m / q; h.z *= m / q; } } } };
