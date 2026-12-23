// 게임 자료: 기운(원소), 무공, 장비, 적, 사냥터, 퀘스트, 대사
export const ELEM = {
  fist: { n: '권', k: '권기', c: 0xffc46a, adj: '묵직한' }, blade: { n: '검', k: '검기', c: 0x9fe4ff, adj: '예리한' }, venom: { n: '독', k: '독기', c: 0x8dff6a, adj: '쉰내 나는' },
  fire: { n: '화', k: '화기', c: 0xff7a3a, adj: '불타는' }, yin: { n: '음', k: '음기', c: 0xc79bff, adj: '서늘한' } };
export const ELEMS = Object.keys(ELEM);

export const REALMS = [[1, '걸인'], [3, '삼류'], [6, '이류'], [10, '일류'], [14, '절정'], [18, '초절정'], [22, '화경'], [26, '천하제일']];
export const MAXLV = 30;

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
  meteor: { n: '유성추', e: 'fire', mp: 38, cd: 15, mul: 6.5, clip: 'slam', d: '불타는 바위를 떨어뜨려 넓게 날려 버린다.' } };

export const RARITY = [['낡은', 0xb8b0a2], ['쓸 만한', 0x7fd07a], ['이름난', 0x5fb0ff], ['전설의', 0xc583ff], ['천하의', 0xffb84a]];
export const WEAPONS = { stick: { n: '타구 막대', atk: 1.0, spd: 1.12, reach: 3.0, e: 'fist' }, staff: { n: '철봉', atk: 1.12, spd: 0.95, reach: 3.5, e: 'fist' }, jian: { n: '장검', atk: 1.05, spd: 1.15, reach: 3.1, e: 'blade' }, dao: { n: '박도', atk: 1.2, spd: 0.98, reach: 3.0, e: 'fire' }, spear: { n: '장창', atk: 1.1, spd: 0.95, reach: 4.2, e: 'venom' }, great: { n: '참마대검', atk: 1.42, spd: 0.8, reach: 3.9, e: 'yin' } };
export const ARMORS = ['누더기', '무명 도포', '가죽 갑의', '비단 무복', '은사 갑의', '천잠보의'], NECKS = ['염주', '옥 목걸이', '늑대 이빨', '비취 노리개'], RINGS = ['쇠가락지', '옥가락지', '용무늬 반지', '해골 반지'];
export const AFFIX = { crit: ['치명타', 3, 8, '%'], leech: ['흡혈', 1, 3, '%'], haste: ['공격 속도', 4, 10, '%'], mpr: ['내공 회복', 8, 20, '%'], hp: ['체력', 6, 14, '%'], move: ['이동 속도', 3, 7, '%'], bowl: ['동냥 솜씨', 8, 20, '%'], area: ['공격 범위', 4, 10, '%'] };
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
  jeokwol: { n: '흑건파 두목 적월', boss: 1, e: 'fire', hp: 265, atk: 2.70, sp: 5.4, r: 2.6, clip: 'slash', s: 1.25, moves: ['fan', 'leap', 'call'] }, baekgol: { n: '백골 부인', boss: 1, e: 'yin', hp: 309, atk: 2.70, sp: 4.6, r: 2.8, clip: 'spin', s: 1.3, moves: ['orbs', 'graves', 'call'] },
  gumiho: { n: '구미호 아랑', boss: 1, e: 'fire', hp: 354, atk: 2.84, sp: 6.0, r: 2.8, clip: 'sliceD', s: 1.25, moves: ['orbs', 'leap', 'fan'] }, captain: { n: '시간 추적대장 강하나', boss: 1, e: 'blade', hp: 398, atk: 2.97, sp: 5.6, r: 3.0, clip: 'spin', s: 1.25, moves: ['beam', 'leap', 'call'] }, cheonma: { n: '천마 설무연', boss: 1, e: 'yin', hp: 575, atk: 3.24, sp: 5.8, r: 3.2, clip: 'slash', s: 1.35, moves: ['fan', 'orbs', 'graves', 'beam', 'leap'] } };

export const ZONES = {
  town: { n: '버들골', sub: '강호에서 가장 가난한 마을', lv: 0, R: 34, safe: 1, theme: 'town' },
  camp: { n: '흑건파 산채', sub: '마을을 뜯어먹는 도적 떼', lv: 1, R: 62, theme: 'autumn', foes: ['bandit', 'thug'], boss: 'jeokwol' },
  grave: { n: '버려진 사당', sub: '죽은 자가 밥을 찾는 곳', lv: 5, R: 62, theme: 'grave', foes: ['skeleton', 'jiangshi', 'ghost', 'skelwar'], boss: 'baekgol' },
  forest: { n: '여우 고개', sub: '길손을 홀리는 요괴의 숲', lv: 10, R: 64, theme: 'forest', foes: ['spider', 'wolf', 'dokkaebi', 'fox', 'treant'], boss: 'gumiho' },
  rift: { n: '시간의 틈', sub: '천마가 찢은 하늘 아래', lv: 15, R: 62, theme: 'rift', foes: ['agent', 'soldier', 'scifi', 'trex'], boss: 'captain' },
  peak: { n: '천마봉', sub: '눈 덮인 마교의 본산', lv: 20, R: 64, theme: 'snow', foes: ['cultist', 'demon', 'yeti', 'cyclops', 'dragon'], boss: 'cheonma' } };
export const FIELD = ['camp', 'grave', 'forest', 'rift', 'peak'];

export const NPCS = {
  master: { n: '취노', t: '술 취한 늙은 거지', m: 'master', x: 0, z: -5.5, yaw: 0 }, smith: { n: '단야', t: '대장장이', m: 'smith', x: -11.5, z: -3, yaw: 1.1, shop: 'smith' }, healer: { n: '서하', t: '약방 주인', m: 'healer', x: 11.5, z: -3, yaw: -1.1, shop: 'healer' }, inn: { n: '홍련', t: '객잔 주인', m: 'inn', x: 8.5, z: -11.5, yaw: -0.5, shop: 'inn' }, granny: { n: '옥분', t: '마을 어른', m: 'granny', x: -7.5, z: -12, yaw: 0.6 } };
export const ALLIES = { seolha: { n: '설하', t: '빙설문의 검객', m: 'seolha', e: 'blade', clip: ['sliceD', 'sliceH', 'spin'], r: 2.8, sp: 7.4 }, yeonhwa: { n: '연화', t: '떠돌이 도사', m: 'yeonhwa', e: 'fire', clip: ['cast'], r: 11, sp: 6.8, ranged: 1 } };

const S = (who, ...l) => l.map((t) => [who, t]);
/** 큰 줄기 퀘스트. talk: 말 걸기 / kill: 사냥 / fate: 기연 찾기 / boss: 두목 */
export const QUESTS = [
  { t: 'talk', npc: 'master', n: '술 취한 거지에게 말 걸기', say: [...S('master', '끄윽. 너, 사흘은 굶은 얼굴이구나.'), ...S('me', '어르신도 거지면서요.'), ...S('master', '허허, 나는 다르지. 나는 무공도 빌어먹는 거지다.', '이 그릇을 가져라. 쓰러뜨린 놈들의 기운이 여기 고인다. 셋이 고이면 휘저어 던져라. 그것이 잡탕무공이다.'), ...S('me', '밥그릇으로 싸우라고요?'), ...S('master', '밥그릇 걸고 싸우는 놈이 제일 무서운 법이다. 마침 산채 도적놈들이 마을 쌀을 털어 갔구나.')], give: { skill: 'palm', weapon: 'stick' }, xp: 10 },
  { t: 'kill', zone: 'camp', c: 120, n: '흑건파 쓸어버리기', hint: '마을 남쪽 문으로 나가면 사냥터를 고를 수 있습니다.', xp: 60 },
  { t: 'fate', zone: 'camp', c: 1, n: '산채에 숨은 기연 찾기', hint: '빛기둥이 솟은 곳에 기연이 있습니다.', xp: 50 },
  { t: 'boss', zone: 'camp', n: '두목 적월 쓰러뜨리기', say: S('jeokwol', '거지 하나가 내 산채를 비웠다고?', '좋다, 네 밥그릇까지 털어 주마!'), xp: 160 },
  { t: 'talk', npc: 'granny', n: '옥분에게 쌀 돌려주기', say: [...S('granny', '아이고, 쌀이 돌아왔구나! 네가 거지 중의 상거지다!'), ...S('me', '칭찬이죠?'), ...S('seolha', '산채를 혼자 비운 사람이 당신인가요? 저는 빙설문의 설하입니다.', '사문의 원수가 버려진 사당에 숨었어요. 함께 싸우게 해 주세요.'), ...S('me', '밥값은 각자 내는 겁니다.')], ally: 'seolha', xp: 60 },
  { t: 'kill', zone: 'grave', c: 200, n: '일어난 시체들 잠재우기', xp: 170 }, { t: 'fate', zone: 'grave', c: 2, n: '사당의 기연 두 곳 찾기', xp: 140 },
  { t: 'boss', zone: 'grave', n: '백골 부인 쓰러뜨리기', say: S('baekgol', '배고파라. 삼백 년을 굶었어.', '네 그릇에 든 것, 그걸 다오.'), xp: 420 },
  { t: 'talk', npc: 'master', n: '스승에게 사당 이야기 전하기', say: [...S('me', '백골 부인이 그릇을 알아보던데요.'), ...S('master', '...그 그릇에는 본래 짝이 있었다. 내 첫 제자가 들고 나갔지.'), ...S('yeonhwa', '그 짝을 든 사람이 여우 고개의 봉인을 풀었어요. 저는 도사 연화, 부적값은 외상으로 받습니다.'), ...S('me', '거지한테 외상을 준다고요?')], ally: 'yeonhwa', xp: 120 },
  { t: 'kill', zone: 'forest', c: 260, n: '여우 고개의 요괴 퇴치', xp: 420 }, { t: 'fate', zone: 'forest', c: 2, n: '숲속 기연 두 곳 찾기', xp: 320 },
  { t: 'boss', zone: 'forest', n: '구미호 아랑 쓰러뜨리기', say: S('gumiho', '사람의 간 백 개보다 그 그릇 하나가 탐나는구나.', '홀려 줄 테니 스스로 바치렴.'), xp: 900 },
  { t: 'talk', npc: 'inn', n: '홍련에게 소문 듣기', say: [...S('inn', '큰일 났어! 하늘이 찢어지고 이상한 옷 입은 사람들이 쏟아져!', '쇠 막대기를 들고 "여기가 몇 년도냐"고 묻더라니까.'), ...S('me', '뭐라고 답했어요?'), ...S('inn', '외상값부터 갚으라고 했지.')], xp: 260 },
  { t: 'kill', zone: 'rift', c: 320, n: '시간의 틈에서 온 자들 막기', xp: 900 }, { t: 'fate', zone: 'rift', c: 2, n: '틈새의 기연 두 곳 찾기', xp: 650 },
  { t: 'boss', zone: 'rift', n: '추적대장 강하나 쓰러뜨리기', say: S('captain', '시간 추적대 강하나다. 그 그릇은 압수한다.', '저항하면 과거째로 지운다.'), xp: 1700 },
  { t: 'talk', npc: 'master', n: '스승에게 진실 듣기', say: [...S('master', '이제 말하마. 천마 설무연, 그 아이가 내 첫 제자다.', '너처럼 굶던 아이였다. 나는 무공만 주고 밥을 주지 않았지.'), ...S('me', '그래서 천하를 통째로 먹으려 드는 거군요.'), ...S('master', '가서 이겨라. 그리고... 이걸 전해 다오.'), ...S('me', '주먹밥이요?'), ...S('master', '서른 해 늦은 밥이다.')], xp: 500 },
  { t: 'kill', zone: 'peak', c: 400, n: '천마봉 오르기', xp: 1700 }, { t: 'fate', zone: 'peak', c: 2, n: '눈 속의 기연 두 곳 찾기', xp: 1200 },
  { t: 'boss', zone: 'peak', n: '천마 설무연과 결판내기', say: [...S('cheonma', '스승이 보낸 새 거지냐. 그 그릇은 내 것과 한 짝이지.'), ...S('me', '밥 가져왔는데요.'), ...S('cheonma', '...늦었다. 천하를 다 삼켜도 배가 고프다. 너도 삼켜 주마!')], end: [...S('cheonma', '졌다. 그런데 왜 숨통을 끊지 않지?'), ...S('me', '먹으면서 싸우는 거 아니랬어요. 자, 주먹밥.'), ...S('cheonma', '...식었구나.', '...맛있구나.'), ...S('me', '다 먹었으면 설거지는 선배가 하세요.')], xp: 5000 },
  { t: 'free', n: '천하제일 거지. 자유롭게 사냥하기', xp: 0 } ];
/** 마주침 말 (기연을 만났을 때) */
export const FATES = { book: ['바위틈에 낀 낡은 비급', '벼락 맞은 나무 속 석함', '누군가 베고 자던 책'], pill: ['이끼 덮인 약탕관', '두루미가 품던 단약', '신선이 두고 간 도시락'], gear: ['해골이 끌어안은 궤짝', '거꾸로 꽂힌 채 녹슬지 않은 무기', '폭포 뒤의 보물함'] };
