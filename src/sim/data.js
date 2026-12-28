import { SECT_SKILLS } from './sects.js';
// 게임 자료: 기운(원소), 무공, 장비, 적, 사냥터, 퀘스트, 대사
export const ELEM = {
  fist: { n: '권', k: '권기', c: 0xffc46a, adj: '묵직한' }, blade: { n: '검', k: '검기', c: 0x9fe4ff, adj: '예리한' }, venom: { n: '독', k: '독기', c: 0x8dff6a, adj: '쉰내 나는' },
  fire: { n: '화', k: '화기', c: 0xff7a3a, adj: '불타는' }, yin: { n: '음', k: '음기', c: 0xc79bff, adj: '서늘한' } };
export const ELEMS = Object.keys(ELEM);

export const REALMS = [[1, '걸인'], [3, '삼류'], [6, '이류'], [10, '일류'], [14, '절정'], [18, '초절정'], [22, '화경'], [26, '천하제일'], [32, '현경'], [40, '생사경'], [50, '조화경'], [60, '무극경'], [72, '신화경'], [85, '천외천'],
  /* 여기부터 신급 */ [100, '반신'], [200, '현신'], [300, '진신'], [400, '투신'], [500, '전신'], [600, '상신'], [700, '신왕'], [800, '신제'], [900, '주신'], [999, '창세신']];
export const MAXLV = 999, MAXSK = 10;
/** 장마다 사냥터 단계 */
export const LVS = [1, 5, 10, 15, 19, 23];

/** 무공. mul = 공격력 배수, mp = 내공, cd = 초 */
export const SKILLS = {
  palm: { n: '동냥장', e: 'fist', mp: 12, cd: 2.2, mul: 2.6, clip: 'cross', d: '손바닥을 내밀어 앞을 한꺼번에 밀어낸다. 스승의 첫 가르침.' },
  whirl: { n: '회풍검', e: 'blade', mp: 22, cd: 7, mul: 1.1, clip: 'spinning', d: '몸을 돌리며 둘레를 연달아 벤다. 움직이면서 쓸 수 있다.' },
  rain: { n: '천검우', e: 'blade', mp: 32, cd: 11, mul: 2.4, clip: 'raise', d: '하늘에서 검이 비처럼 쏟아진다.' },
  flame: { n: '염화장', e: 'fire', mp: 26, cd: 8, mul: 2.2, clip: 'slash', d: '앞으로 불기둥이 줄지어 솟고 적이 불탄다.' },
  frost: { n: '빙백장', e: 'yin', mp: 28, cd: 12, mul: 2.0, clip: 'slam', d: '둘레를 얼려 적을 3초 동안 멈춘다.' },
  bolt: { n: '벽력수', e: 'fist', mp: 24, cd: 7, mul: 2.8, clip: 'cast', d: '번개가 적에서 적으로 열 번 옮겨붙는다.' },
  miasma: { n: '만독연', e: 'venom', mp: 24, cd: 10, mul: 0.6, clip: 'cast', d: '독안개를 깔아 안에 든 적을 녹인다.' },
  qi: { n: '참월검기', e: 'blade', mp: 18, cd: 4, mul: 3.0, clip: 'sliceH', d: '초승달 검기가 모두를 꿰뚫고 날아간다.' },
  storm: { n: '용권풍', e: 'yin', mp: 34, cd: 14, mul: 0.8, clip: 'raise', d: '회오리가 적을 빨아들여 띄운다.' },
  shades: { n: '분신난무', e: 'yin', mp: 36, cd: 18, mul: 1.6, clip: 'raise', d: '그림자 분신 여섯이 튀어나가 가까운 적을 벤다.' },
  meteor: { n: '유성추', e: 'fire', mp: 38, cd: 15, mul: 6.5, clip: 'slam', d: '불타는 바위를 떨어뜨려 넓게 날려 버린다.' }, ...SECT_SKILLS };
Object.assign(SKILLS.palm, { sect: 'gaebang', tier: 1 });
export const skMul = (l) => 1 + (l - 1) * 0.22, skCd = (l) => 1 - Math.min(0.3, (l - 1) * 0.05);

export const RARITY = [['낡은', 0xb8b0a2], ['쓸 만한', 0x7fd07a], ['이름난', 0x5fb0ff], ['전설의', 0xc583ff], ['천하의', 0xffb84a], ['신살의', 0xff4a6a]];
export const WEAPONS = { stick: { n: '타구 막대', atk: 1.0, spd: 1.12, reach: 3.0, e: 'fist' }, staff: { n: '철봉', atk: 1.12, spd: 0.95, reach: 3.5, e: 'fist' }, jian: { n: '장검', atk: 1.05, spd: 1.15, reach: 3.1, e: 'blade' }, dao: { n: '박도', atk: 1.2, spd: 0.98, reach: 3.0, e: 'fire' }, spear: { n: '장창', atk: 1.1, spd: 0.95, reach: 4.2, e: 'venom' }, great: { n: '참마대검', atk: 1.42, spd: 0.8, reach: 3.9, e: 'yin' }, fan: { n: '철선', atk: 1.0, spd: 1.18, reach: 3.3, e: 'yin' }, scythe: { n: '혈겸', atk: 1.3, spd: 0.9, reach: 4.0, e: 'fire' }, gauntlet: { n: '권갑', atk: 1.02, spd: 1.3, reach: 2.8, e: 'fist' }, dagger: { n: '비수', atk: 0.94, spd: 1.38, reach: 2.7, e: 'venom' }, flute: { n: '철적', atk: 1.0, spd: 1.2, reach: 3.1, e: 'yin' }, whisk: { n: '불진', atk: 1.05, spd: 1.1, reach: 3.6, e: 'yin' }, axe: { n: '개산대부', atk: 1.38, spd: 0.85, reach: 3.4, e: 'fist' }, darts: { n: '비침통', atk: 0.96, spd: 1.32, reach: 3.4, e: 'venom' }, demon: { n: '천마검', atk: 1.24, spd: 1.0, reach: 3.4, e: 'yin' } };
export const ARMORS = ['누더기', '무명 도포', '가죽 갑의', '비단 무복', '은사 갑의', '천잠보의'], NECKS = ['염주', '옥 목걸이', '늑대 이빨', '비취 노리개'], RINGS = ['쇠가락지', '옥가락지', '용무늬 반지', '해골 반지'], HELMS = ['헌 두건', '대나무 삿갓', '무인 머리띠', '은관', '봉황 비녀', '천룡관'], BOOTS = ['짚신', '가죽신', '경공화', '비단 당혜', '답설화', '능공화'];
export const SLOTS = { weapon: '무기', helm: '머리', armor: '갑의', boots: '신발', neck: '목걸이', ring: '반지' };
export const AFFIX = { crit: ['치명타', 3, 8, '%'], leech: ['흡혈', 1, 3, '%'], haste: ['공격 속도', 4, 10, '%'], mpr: ['내공 회복', 8, 20, '%'], hp: ['체력', 6, 14, '%'], move: ['이동 속도', 3, 7, '%'], bowl: ['동냥 솜씨', 8, 20, '%'], area: ['공격 범위', 4, 10, '%'], slay: ['신에게 주는 피해', 0, 0, '%'], ward: ['신에게 받는 피해 줄임', 0, 0, '%'] };
export const ELIXIRS = [
  { id: 'root', n: '백년 묵은 산삼', d: '최대 체력이 크게 는다.', f: { hp: 0.14 }, bad: '' }, { id: 'snow', n: '설련 단약', d: '최대 내공과 회복이 는다.', f: { mp: 0.18 }, bad: '' }, { id: 'tiger', n: '호골환', d: '공격력이 는다.', f: { atk: 0.09 }, bad: '' },
  { id: 'blood', n: '혈영단', d: '공격력이 크게 늘지만 체력이 준다.', f: { atk: 0.17, hp: -0.08 }, bad: '독한 약' }, { id: 'wind', n: '풍신환', d: '이동과 공격이 빨라진다.', f: { haste: 0.07, move: 0.05 }, bad: '' }, { id: 'rice', n: '정체불명의 찬밥', d: '먹어 봐야 안다. 무엇이든 될 수 있다.', f: null, bad: '도박' } ];

/** 적. hp/atk 는 사냥터 단계에 곱해진다. r=사거리 */
export const FOES = {
  bandit: { n: '흑건파 여무사', e: 'blade', hp: 1.0, atk: 1, sp: 4.4, r: 1.9, clip: 'sliceH' }, thug: { n: '흑건파 졸개', e: 'fist', hp: 1.15, atk: 1.1, sp: 4.0, r: 2.1, clip: 'slam' },
  jiangshi: { n: '강시', e: 'yin', hp: 1.3, atk: 1.1, sp: 3.4, r: 1.7, clip: 'raise', hop: 1, run: 'lie' }, skeleton: { n: '백골 병사', e: 'fist', hp: 0.9, atk: 1, sp: 4.2, r: 1.8, clip: 'attack' }, skelwar: { n: '백골 장수', e: 'blade', hp: 2.0, atk: 1.3, sp: 3.8, r: 2.1, clip: 'attack' }, ghost: { n: '원귀', e: 'yin', hp: 0.8, atk: 0.9, sp: 4.8, r: 1.7, clip: 'attack', float: 0.5 },
  spider: { n: '독거미', e: 'venom', hp: 0.8, atk: 0.9, sp: 5.0, r: 1.7, clip: 'attack' }, wolf: { n: '승냥이', e: 'fist', hp: 0.9, atk: 1.1, sp: 6.2, r: 1.8, clip: 'attack' }, dokkaebi: { n: '도깨비', e: 'fire', hp: 1.5, atk: 1.2, sp: 4.0, r: 1.9, clip: 'attack' }, treant: { n: '목신', e: 'venom', hp: 3.0, atk: 1.6, sp: 2.6, r: 2.4, clip: 'attack' }, fox: { n: '여우 요괴', e: 'fire', hp: 0.7, atk: 1, sp: 6.4, r: 1.7, clip: 'attack' },
  agent: { n: '검은 양복단', e: 'fist', hp: 1.0, atk: 1, sp: 4.8, r: 1.9, clip: 'chop' }, scifi: { n: '미래 창병', e: 'blade', hp: 1.2, atk: 1.2, sp: 4.6, r: 2.5, clip: 'stab' }, soldier: { n: '특수 부대원', e: 'fire', hp: 1.2, atk: 1.1, sp: 4.4, r: 1.9, clip: 'chop' }, trex: { n: '폭군룡', e: 'fire', hp: 9, atk: 2.4, sp: 4.6, r: 3.6, clip: 'attack', big: 1 },
  cultist: { n: '마교 신도', e: 'yin', hp: 1.1, atk: 1.1, sp: 4.8, r: 2.0, clip: 'sliceD' }, demon: { n: '적귀', e: 'fire', hp: 1.6, atk: 1.3, sp: 4.4, r: 1.9, clip: 'attack' }, yeti: { n: '설인', e: 'yin', hp: 2.8, atk: 1.6, sp: 3.6, r: 2.3, clip: 'attack' }, cyclops: { n: '외눈 거한', e: 'fist', hp: 2.6, atk: 1.6, sp: 3.4, r: 2.2, clip: 'attack' }, dragon: { n: '새끼 이무기', e: 'venom', hp: 1.3, atk: 1.2, sp: 5.2, r: 1.9, clip: 'attack', float: 0.9 },
  assassin: { n: '살막 자객', e: 'venom', hp: 0.95, atk: 1.15, sp: 5.6, r: 1.8, clip: 'stab' }, bat: { n: '박쥐 요괴', e: 'yin', hp: 0.7, atk: 0.9, sp: 5.8, r: 1.6, clip: 'attack', float: 0.8 }, panda: { n: '술 취한 곰', e: 'fist', hp: 2.4, atk: 1.4, sp: 3.6, r: 2.1, clip: 'attack' },
  raider: { n: '사막 마적', e: 'blade', hp: 1.05, atk: 1.1, sp: 5.0, r: 2.0, clip: 'sliceD' }, cactus: { n: '선인장 요괴', e: 'venom', hp: 1.3, atk: 1.1, sp: 3.8, r: 1.8, clip: 'attack' }, skull: { n: '모래 해골', e: 'fire', hp: 0.8, atk: 1.1, sp: 5.2, r: 1.6, clip: 'attack', float: 0.4 }, raptor: { n: '모래 비룡', e: 'fire', hp: 6.5, atk: 2.0, sp: 6.0, r: 3.0, clip: 'attack', big: 1 },
  pirate: { n: '흑교 해적', e: 'blade', hp: 1.05, atk: 1.1, sp: 4.8, r: 2.0, clip: 'chop' }, crab: { n: '집게 요괴', e: 'fist', hp: 1.5, atk: 1.2, sp: 4.0, r: 1.8, clip: 'attack' }, alien: { n: '심해 물귀신', e: 'yin', hp: 1.4, atk: 1.2, sp: 4.2, r: 1.9, clip: 'attack' }, kingcrab: { n: '바위 집게왕', m: 'crab', e: 'fist', hp: 8, atk: 2.2, sp: 4.0, r: 2.6, clip: 'attack', big: 1, s: 2.4 },
  terra: { n: '황릉 토용', e: 'fist', hp: 1.5, atk: 1.2, sp: 4.0, r: 2.5, clip: 'stab' }, bloodcult: { n: '혈지 광신도', e: 'fire', hp: 1.1, atk: 1.2, sp: 5.0, r: 2.3, clip: 'sliceH' }, warlord: { n: '마교 장수', e: 'yin', hp: 5, atk: 1.7, sp: 4.6, r: 2.5, clip: 'slam', men: 1, s: 1.15 },
  yahui: { n: '살막주 야희', boss: 1, e: 'venom', hp: 290, atk: 2.7, sp: 6.4, r: 2.6, clip: 'stab', s: 1.22, moves: ['leap', 'orbs', 'leap', 'call'] }, saran: { n: '사막여제 사란', boss: 1, e: 'fire', hp: 330, atk: 2.8, sp: 5.2, r: 2.8, clip: 'spin', s: 1.28, moves: ['graves', 'fan', 'beam', 'call'] }, heukgyo: { n: '해적 여왕 흑교', boss: 1, e: 'blade', hp: 330, atk: 2.8, sp: 5.4, r: 2.8, clip: 'slash', s: 1.28, moves: ['fan', 'leap', 'graves', 'call'] },
  jinryeong: { n: '황릉의 여제 진령', boss: 1, e: 'fist', hp: 360, atk: 2.85, sp: 4.8, r: 3.2, clip: 'spin', s: 1.32, moves: ['beam', 'graves', 'orbs', 'call'] }, jeokryeon: { n: '혈마 적련', boss: 1, e: 'fire', hp: 370, atk: 2.9, sp: 5.8, r: 3.2, clip: 'sliceH', s: 1.3, moves: ['orbs', 'fan', 'leap', 'graves'] }, mukryeon: { n: '좌호법 묵련', boss: 1, e: 'yin', hp: 420, atk: 3.0, sp: 5.8, r: 3.1, clip: 'slash', s: 1.3, moves: ['fan', 'beam', 'leap', 'call'] },
  jeokwol: { n: '흑건파 두목 적월', boss: 1, e: 'fire', hp: 265, atk: 2.70, sp: 5.4, r: 2.6, clip: 'slash', s: 1.25, moves: ['fan', 'leap', 'call'] }, baekgol: { n: '백골 부인', boss: 1, e: 'yin', hp: 309, atk: 2.70, sp: 4.6, r: 2.8, clip: 'spin', s: 1.3, moves: ['orbs', 'graves', 'call'] },
  gumiho: { n: '구미호 아랑', boss: 1, e: 'fire', hp: 354, atk: 2.84, sp: 6.0, r: 2.8, clip: 'sliceD', s: 1.25, moves: ['orbs', 'leap', 'fan'] }, captain: { n: '시간 추적대장 강하나', boss: 1, e: 'blade', hp: 398, atk: 2.97, sp: 5.6, r: 3.0, clip: 'spin', s: 1.25, moves: ['beam', 'leap', 'call'] }, cheonma: { n: '천마신교 천마 설무연', boss: 1, e: 'yin', hp: 575, atk: 3.24, sp: 5.8, r: 3.2, clip: 'slash', s: 1.35, moves: ['fan', 'orbs', 'graves', 'beam', 'leap'] } };
FOES.jincheonma = { ...FOES.cheonma, n: '천마신교 진천마', m: 'cheonma', e: 'fire', hp: 640, atk: 3.4, s: 1.55 };

export const ZONES = {
  town: { n: '버들골', sub: '강호에서 가장 가난한 마을', lv: 0, R: 34, safe: 1, theme: 'town' },
  camp: { n: '흑건파 산채', sub: '마을을 뜯어먹는 도적 떼', lv: 1, R: 62, theme: 'autumn', foes: ['bandit', 'thug'], boss: 'jeokwol' },
  grave: { n: '버려진 사당', sub: '죽은 자가 밥을 찾는 곳', lv: 5, R: 62, theme: 'grave', foes: ['skeleton', 'jiangshi', 'ghost', 'skelwar'], boss: 'baekgol' },
  forest: { n: '여우 고개', sub: '길손을 홀리는 요괴의 숲', lv: 10, R: 64, theme: 'forest', foes: ['spider', 'wolf', 'dokkaebi', 'fox', 'treant'], boss: 'gumiho' },
  rift: { n: '시간의 틈', sub: '천마가 찢은 하늘 아래', lv: 15, R: 62, theme: 'rift', foes: ['agent', 'soldier', 'scifi', 'trex'], boss: 'captain' },
  peak: { n: '천마봉', sub: '눈 덮인 천마신교의 본산', lv: 20, R: 64, theme: 'snow', foes: ['cultist', 'demon', 'yeti', 'cyclops', 'dragon'], boss: 'cheonma' },
  bamboo: { n: '청죽림', sub: '발소리가 먼저 죽는 대숲', lv: 5, R: 62, theme: 'bamboo', foes: ['assassin', 'bat', 'panda'], boss: 'yahui' },
  desert: { n: '타클라 사막', sub: '해가 지지 않는 모래바다', lv: 10, R: 66, theme: 'desert', foes: ['raider', 'cactus', 'skull', 'raptor'], boss: 'saran' },
  coast: { n: '귀신 항구', sub: '물 빠진 바다의 해적 소굴', lv: 10, R: 62, theme: 'coast', foes: ['pirate', 'crab', 'alien', 'kingcrab'], boss: 'heukgyo' },
  tomb: { n: '황릉', sub: '천 년 묵은 여제의 무덤', lv: 15, R: 60, theme: 'tomb', foes: ['terra', 'skeleton', 'bat', 'skelwar'], boss: 'jinryeong' },
  marsh: { n: '혈지', sub: '피가 고여 늪이 된 땅', lv: 15, R: 62, theme: 'marsh', foes: ['bloodcult', 'spider', 'demon', 'treant'], boss: 'jeokryeon' },
  war: { n: '낙양벌 전장', sub: '정파 연합과 천마신교가 맞붙은 벌판', lv: 19, R: 70, theme: 'war', war: 1, foes: ['cultist', 'bloodcult', 'assassin', 'cyclops'], boss: 'mukryeon' } };
export const FIELD = ['camp', 'bamboo', 'grave', 'forest', 'desert', 'coast', 'tomb', 'marsh', 'rift', 'war', 'peak'];

/** 이곳에 사는 사람들 */
export const npcsOf = (z) => z.npcs ?? NPCS;
export const NPCS = {
  master: { n: '취노', t: '술 취한 늙은 거지', m: 'master', x: 0, z: -5.5, yaw: 0 }, smith: { n: '단야', t: '대장장이', m: 'smith', x: -11.5, z: -3, yaw: 1.1, shop: 'smith' }, healer: { n: '서하', t: '약방 주인', m: 'healer', x: 11.5, z: -3, yaw: -1.1, shop: 'healer' }, inn: { n: '홍련', t: '객잔 주인', m: 'inn', x: 8.5, z: -11.5, yaw: -0.5, shop: 'inn' }, granny: { n: '옥분', t: '마을 어른', m: 'granny', x: -7.5, z: -12, yaw: 0.6 }, merchant: { n: '묘월', t: '신비상인', m: 'merchant', x: 6.8, z: 11.5, yaw: -2.2, shop: 'merchant' } };
/** 마주침 말 (기연을 만났을 때) */
export const FATES = { book: ['바위틈에 낀 낡은 비급', '벼락 맞은 나무 속 석함', '누군가 베고 자던 책'], pill: ['이끼 덮인 약탕관', '두루미가 품던 단약', '신선이 두고 간 도시락'], gear: ['해골이 끌어안은 궤짝', '거꾸로 꽂힌 채 녹슬지 않은 무기', '폭포 뒤의 보물함'] };
