// 탑 101층부터 999층까지: 별들, 서른 마왕, 그리스와 로마와 북유럽의 신들. 그리고 회귀.
// 신의 이름과 맡은 일은 고대 신화(공공의 이야기)에서, 말투와 이야기는 새로 지었다. 마왕은 모두 새로 지었다.
import { FOES } from './data.js';
export const PEAK = 999, LOOPS = 100;
const KIND = { b: { hp: 1.05, atk: 1.05, sp: 5.2, r: 1.8 }, f: { hp: 0.85, atk: 0.95, sp: 5.4, r: 1.7, float: 0.8 }, h: { hp: 2.6, atk: 1.5, sp: 4.0, r: 2.3 } };
const FLY = new Set(['bee', 'bat', 'ghost', 'skull', 'cthulhu', 'bot_fly']), CLIP = { scifi: 'stab', terra: 'stab', cultist: 'sliceD', soldier: 'chop', guard: 'stab', assassin: 'stab', jiangshi: 'raise', warlord: 'slam', raider: 'sliceD', pirate: 'chop', bloodcult: 'sliceH' };
/** 무리: [이름, 몸, 기운, 크기] 셋. 셋째는 덩치 */
const SETS = {}; const pack = (k, tint, ...l) => { SETS[k] = l.map(([n, m, e, s], i) => { const id = `hv_${k}${i}`, kind = i === 2 ? 'h' : FLY.has(m) ? 'f' : 'b'; FOES[id] = { n, m, e, clip: CLIP[m] ?? 'attack', ...KIND[kind], tint, ...(s ? { s } : {}), ...(m === 'terra' || m === 'scifi' || m === 'guard' ? { r: 2.5 } : {}) }; return id; }); };
pack('a0', [0.8, 1.2, 1.6], ['빛 먹는 조각', 'skull', 'yin', 1.2], ['결정 병사', 'terra', 'blade'], ['걷는 수정 기둥', 'cyclops', 'fist']);
pack('a1', [1.1, 1.1, 1.3], ['제국 보병기', 'bot_walk', 'fist'], ['제국 정찰기', 'bot_fly', 'fire'], ['제국 공성기', 'bot_big', 'fist']);
pack('a2', [1.3, 0.7, 1.4], ['포자 아이', 'mushroom', 'venom', 1.3], ['포자 떼', 'bee', 'venom'], ['발 달린 숲', 'treant', 'venom']);
pack('a3', [0.5, 1.1, 1.6], ['물 숨 쉬는 이', 'alien', 'yin'], ['조수를 끄는 눈', 'cthulhu', 'yin', 0.8], ['섬을 진 게', 'crab', 'fist', 1.6]);
pack('a4', [1.4, 1.1, 0.5], ['일벌 병정', 'bee', 'venom', 1.3], ['벽 타는 유모', 'spider', 'venom', 1.4], ['여왕의 가마꾼', 'spider', 'fist', 2.2]);
pack('a5', [0.8, 1.2, 0.8], ['은하 사냥꾼', 'raptor', 'fist', 0.8], ['별가죽 새', 'dragon', 'fire'], ['운석 껍질', 'stego', 'fist', 0.9]);
pack('a6', [1.0, 0.8, 1.5], ['별 낚는 창잡이', 'scifi', 'blade'], ['혜성 사냥개', 'husky', 'fire'], ['성운 사슴', 'stag', 'yin', 1.2]);
pack('d0', [1.3, 0.5, 0.5], ['후회의 잔불', 'demon', 'fire'], ['밤잠 도둑', 'bat', 'yin'], ['빚쟁이 뿔귀신', 'demon', 'fist', 1.5]);
pack('d1', [0.7, 0.5, 1.3], ['약속 깬 기사', 'skelwar', 'blade'], ['변명하는 해골', 'skull', 'fire', 1.2], ['미뤄 둔 일 더미', 'treant', 'venom', 1.1]);
pack('d2', [0.9, 0.8, 0.8], ['가면 쓴 하객', 'cultist', 'yin'], ['뒷말 새', 'bat', 'venom', 1.2], ['화난 황소', 'bull', 'fist', 1.1]);
pack('g0', [1.25, 1.2, 1.1], ['대리석 창병', 'terra', 'blade'], ['신전의 불씨', 'skull', 'fire', 1.2], ['청동 외눈이', 'cyclops', 'fist']);
pack('g1', [1.1, 1.25, 0.9], ['숲의 이리', 'wolf', 'fist'], ['꿀벌 사제', 'bee', 'venom'], ['미궁의 황소', 'bull', 'fist', 1.2]);
pack('r0', [1.35, 0.8, 0.7], ['붉은 망토 백골', 'skeleton', 'blade'], ['경계의 병사', 'guard', 'blade'], ['군단의 전차마', 'stag', 'fist', 1.2]);
pack('r1', [1.2, 1.05, 0.75], ['아궁이 불', 'demon', 'fire'], ['가면극 배우', 'jiangshi', 'yin'], ['문간의 거인', 'cyclops', 'fist']);
pack('n0', [0.85, 1.05, 1.35], ['다시 일어선 전사', 'skelwar', 'blade'], ['생각과 기억', 'bat', 'yin', 1.2], ['서리 거인', 'yeti', 'yin', 1.2]);
pack('n1', [0.8, 1.3, 1.2], ['룬을 새긴 이리', 'husky', 'yin'], ['오로라 정령', 'ghost', 'yin'], ['뿌리 갉는 용', 'dragon', 'venom', 1.5]);
pack('z0', [1.4, 1.35, 1.0], ['황금 갑주', 'terra', 'blade'], ['번개 깃', 'bat', 'fire', 1.3], ['하늘 황소', 'bull', 'fire', 1.3]);
pack('z1', [0.4, 0.4, 0.9], ['아직 없는 것', 'ghost', 'yin'], ['이름이 되기 전', 'cthulhu', 'yin'], ['틈의 짐승', 'dragon', 'yin', 1.6]);

// ── 주인들: [이름, 맡은 일, 몸, 기운, 빛깔, 몸집?]
const W = [1.15, 1.12, 1.05], GOLD = [1.3, 1.15, 0.8], ICE = [0.85, 1.05, 1.3], RED = [1.35, 0.6, 0.6], VIO = [0.9, 0.6, 1.35], GRN = [0.8, 1.25, 0.8];
const ALIEN = [
  ['빛 먹는 자들의 껍질', '첫 번째 별. 빛을 먹고 그림자를 남기는 결정족', 'a0', ['수정 문지기 오라', '깨지면 둘이 되는', 'cyclops', 'blade', [0.7, 1.1, 1.7], 2.4], ['결정왕 루멘', '별 하나를 다 먹은', 'terra', 'yin', [0.7, 1.2, 1.8], 2.3]],
  ['움직이는 제국', '두 번째 별. 주인이 떠난 줄 모르는 기계들', 'a1', ['제국 근위 삼호', '명령을 천 년째 기다리는', 'mech_b', 'fire', [1.1, 1.1, 1.3], 1.4], ['총독 엔진', '스스로를 황제로 승진시킨', 'mech_c', 'blade', [1.2, 1.1, 1.4], 1.6]],
  ['포자가 내리는 별', '세 번째 별. 모두가 한 뿌리의 형제', 'a2', ['큰형 버섯', '형제가 구천억인', 'mushroom', 'venom', [1.5, 0.6, 1.3], 3.6], ['어머니 균사', '별 밑바닥에 누운', 'treant', 'venom', [1.4, 0.6, 1.4], 2.3]],
  ['뒤집힌 바다', '네 번째 별. 하늘이 물이고 물이 땅', 'a3', ['조수의 집행관', '파도를 접어 다니는', 'alien', 'yin', [0.5, 1.2, 1.7], 2.2], ['달을 삼킨 눈', '밀물을 부르는', 'cthulhu', 'yin', [0.5, 1.1, 1.7], 3.0]],
  ['여섯 벽의 도시', '다섯 번째 별. 생각 하나를 나눠 쓰는 무리', 'a4', ['유모장', '알마다 이름을 붙이는', 'spider', 'venom', [1.4, 1.0, 0.5], 3.4], ['하나뿐인 우리', '백만 마리가 한 사람인', 'bee', 'venom', [1.5, 1.1, 0.4], 3.6]],
  ['멸망하지 않은 공룡', '여섯 번째 별. 운석이 빗나간 곳', 'a5', ['운석을 받아친 이', '박치기로 별을 구한', 'tricera', 'fist', [0.9, 1.2, 0.9], 1.3], ['우주의 폭군', '육천오백만 년을 다스린', 'trex', 'fire', [0.8, 1.2, 1.0], 1.6]],
  ['별을 낚는 유목민', '일곱 번째 별. 고향을 끌고 다니는 사람들', 'a6', ['작살잡이 이레', '혜성을 세 번 놓친', 'captain', 'blade', [0.9, 0.95, 1.3]], ['칸 오로르', '은하 가장자리를 말로 건넌', 'saran', 'fire', [1.2, 0.95, 1.2]]],
  ['꿈꾸는 안개', '여덟 번째 별. 잠든 사람만 사는 곳', 'a3', ['깨우지 않는 간호사', '모두를 재운', 'ghost', 'yin', [0.9, 1.0, 1.6], 2.8], ['꿈의 임자', '깨면 별이 사라지는', 'tall', 'yin', [0.8, 0.9, 1.6], 2.1]],
  ['은하 도서관', '아홉 번째 별. 멸망한 문명을 책으로 꽂아 둔 곳', 'a0', ['연체료 징수관', '만 년 치를 받으러 온', 'bot_big', 'fist', [1.1, 0.9, 1.5], 1.8], ['사서 무한', '마지막 장을 아는', 'jinryeong', 'yin', [0.9, 1.0, 1.4]]],
  ['별들의 전초', '열 번째 별. 마계의 문을 지키던 연합군의 마지막 자리', 'a6', ['연합 사령관 리브', '혼자 남은 군대', 'jeokwol', 'fire', [0.95, 1.0, 1.3]], ['문지기 마왕 바르가', '서른 마왕의 첫 문', 'demon', 'fire', [1.5, 0.45, 0.45], 2.8]]];
/** 서른 마왕. 사람이 두고 간 후회에서 태어났다 */
const DEVIL = [
  ['미룸', '모레', '내일의 산더미', 'demon', 'venom'], ['허세', '바람벽', '속이 빈 궁전', 'm_jeonjin', 'blade'], ['뒷말', '귀엣', '벽마다 귀가 달린 복도', 'gumiho', 'yin'], ['외상', '달포', '장부의 늪', 'demon', 'fist'], ['새치기', '앞서', '끝나지 않는 줄', 'yahui', 'venom'],
  ['핑계', '때문', '까닭의 숲', 'heukgyo', 'yin'], ['시샘', '푸른배', '남의 잔치', 'jeokwol', 'venom'], ['욱함', '화톳불', '식지 않는 가마', 'demon', 'fire'], ['게걸', '한그릇', '바닥없는 솥', 'pig', 'fist'], ['늦잠', '이불', '해가 못 드는 방', 'mukryeon', 'yin'],
  ['거짓말', '참말로', '맹세의 무덤', 'm_ami', 'yin'], ['미련', '돌아봄', '뒤로만 난 길', 'baekgol', 'yin'], ['참견', '내말좀', '훈수 장터', 'granny', 'fist'], ['인색', '한푼', '잠긴 곳간', 'dragon', 'fire'], ['변덕', '아까는', '네 계절이 하루인 뜰', 'saran', 'fire'],
  ['무심', '그러든지', '답장 없는 우체국', 'captain', 'blade'], ['원망', '너때문', '손가락질하는 석상들', 'jeokryeon', 'blade'], ['불면', '세시', '세 시에 멈춘 시계탑', 'tall', 'yin'], ['비교', '옆집', '거울 마을', 'jinryeong', 'fist'], ['자만', '봤느냐', '제 동상만 선 광장', 'warlord', 'fist'],
  ['체념', '됐다', '그만둔 계단', 'jiangshi', 'yin'], ['집착', '한번더', '도박장 붉은 달', 'yeonhwa', 'fire'], ['침묵', '...', '말을 삼킨 우물', 'm_mudang', 'yin'], ['배신', '웃는칼', '등 뒤의 연회', 'm_dangga', 'venom'], ['두려움', '문밖', '불 꺼진 복도', 'cthulhu', 'yin'],
  ['외로움', '하나', '천 인분의 빈 식탁', 'seolha', 'yin'], ['복수', '빚갚음', '끝나지 않는 결투장', 'm_hyeolgyo', 'blade'], ['탐욕', '전부', '삼킨 나라의 뱃속', 'trex', 'fire'], ['절망', '여기까지', '별이 없는 고개', 'cheonma', 'yin'], ['후회', '그때', '돌아가지 못한 날', 'm_magyo', 'fire']];
const AID = [['빚문서 든 시종', 'cultist', 'yin'], ['뿔 없는 근위대장', 'warlord', 'fist'], ['열쇠를 삼킨 개', 'husky', 'fire'], ['웃지 않는 광대', 'assassin', 'venom'], ['녹슨 처형인', 'skelwar', 'blade'], ['잿빛 전령', 'bat', 'fire']];
/** 저급 신 여든: 층마다 문을 지키는 신과 층계의 주인 신. g 그리스, r 로마, n 북유럽 */
const LOW = [
  ['r', '카르데아', '문의 돌쩌귀', 'inn'], ['r', '테르미누스', '밭의 경계석', 'm_sorim'], ['g', '엘피스', '항아리에 남은 희망', 's_ami'], ['g', '에이레네', '평화', 's_mudang'], ['n', '신', '닫힌 문과 거절', 'mukryeon'], ['n', '바르', '맹세', 'seolha'],
  ['r', '로비구스', '곡식의 녹병', 'm_nokrim'], ['r', '베르미누스', '가축의 벌레', 'spider'], ['g', '아테', '눈먼 어리석음', 'yahui'], ['g', '리모스', '굶주림', 'baekgol'], ['n', '스노트라', '예절과 슬기', 's_hyeongsan'], ['n', '그나', '심부름과 하늘길', 's_gollyun'],
  ['r', '클로아키나', '도시의 하수도', 'healer'], ['r', '스테르쿨리누스', '거름', 'm_gaebang'], ['g', '페메', '소문', 'heukgyo'], ['g', '호르코스', '거짓 맹세의 벌', 'm_jeomchang'], ['n', '로픈', '허락받지 못한 혼인', 'yeonhwa'], ['n', '쇠픈', '마음이 기우는 일', 's_jongnam'],
  ['r', '포르낙스', '빵 굽는 화덕', 'smith'], ['r', '메피티스', '땅에서 솟는 독한 김', 's_dangga'], ['g', '아리스타이오스', '벌치기와 치즈', 'm_gongdong'], ['g', '프리아포스', '채소밭과 허수아비', 'cactus'], ['n', '흘린', '슬픔에서 지키는 일', 's_sorim'], ['n', '포르세티', '다툼의 중재', 'm_cheongseong'],
  ['r', '나이니아', '장례의 노래', 'jeokryeon'], ['r', '리비티나', '장사 지내는 일', 's_magyo'], ['g', '멜리노에', '밤의 악몽', 'ghost'], ['g', '모르페우스', '꿈속의 얼굴', 'm_mudang'], ['n', '울르', '활과 눈신', 'm_gollyun'], ['n', '스카디', '겨울 산과 사냥', 's_haenam'],
  ['r', '멜로나', '꿀', 'bee'], ['r', '팔레스', '양 떼와 목자', 's_cheongseong'], ['g', '판', '들판과 까닭 없는 놀람', 'stag'], ['g', '트리톤', '소라 나팔과 파도', 'm_haenam'], ['n', '에기르', '바다의 술잔치', 'pirate'], ['n', '란', '빠진 이를 건지는 그물', 'heukgyo'],
  ['r', '안게로나', '말하지 않는 아픔', 's_jeonjin'], ['r', '안기티아', '뱀과 약', 'snake'], ['g', '히기에이아', '건강', 'healer'], ['g', '모모스', '트집과 비웃음', 'm_ami'], ['n', '크바시르', '피로 술이 된 지혜', 'm_jongnam'], ['n', '브라기', '시와 말솜씨', 'm_hyeongsan'],
  ['r', '숨마누스', '밤에 치는 천둥', 'm_jeonjin'], ['r', '풀고라', '번개', 's_jeomchang'], ['g', '보레아스', '북풍', 'yeti'], ['g', '제피로스', '서풍', 's_gollyun'], ['n', '흐레스벨그', '날개로 바람을 만드는 독수리', 'dragon'], ['n', '노트', '밤', 'mukryeon'],
  ['r', '비카 포타', '이김과 차지함', 's_hwasan'], ['r', '루아', '빼앗은 무기를 태우는 일', 's_hyeolgyo'], ['g', '크라토스', '힘', 'm_nokrim'], ['g', '비아', '억지', 's_nokrim'], ['n', '모디', '성난 용기', 'm_hyeolgyo'], ['n', '마그니', '타고난 힘', 'm_sorim'],
  ['r', '소르스', '뽑기 운', 'merchant'], ['r', '세넥투스', '늙음', 'master'], ['g', '카이로스', '앞머리뿐인 기회', 'm_hwasan'], ['g', '티케', '도시의 운수', 's_gongdong'], ['n', '우르드', '이미 된 일', 'granny'], ['n', '베르단디', '되고 있는 일', 's_jeonjin'],
  ['r', '비두스', '몸과 넋을 가르는 일', 'm_magyo'], ['r', '아이레쿠라', '땅 밑의 과일 바구니', 's_hyeolgyo'], ['g', '카론', '저승 나룻배', 'skelwar'], ['g', '타나토스', '고요한 죽음', 'm_magyo'], ['n', '가름', '저승 문의 개', 'husky'], ['n', '모드구드', '저승 다리의 문지기', 'jeokwol'],
  ['r', '볼투르누스', '강물', 'm_haenam'], ['r', '폰투스', '샘', 's_haenam'], ['g', '아켈로오스', '강들의 우두머리', 'bull'], ['g', '트리아이나', '세 갈래 물길', 'alien'], ['n', '흐림니르', '서리', 'yeti'], ['n', '비다르', '말 없는 복수와 두꺼운 신발', 'm_jongnam'],
  ['g', '네메시스', '넘친 것을 덜어 내는 일', 's_jeomchang'], ['g', '디케', '정의', 's_hyeongsan'], ['r', '피데스', '믿음과 악수', 's_ami'], ['r', '콩코르디아', '마음 맞음', 's_sorim'], ['n', '스쿨드', '되어야 할 일', 's_hwasan'], ['n', '헤르모드', '저승까지 달린 전령', 'm_gollyun'],
  ['g', '헤카테', '갈림길과 횃불', 's_dangga'], ['g', '아이올로스', '바람 주머니', 'm_cheongseong']];
const MID = [
  ['n', '이둔', '늙지 않는 사과', 's_cheongseong'], ['g', '헤르메스', '길과 도둑과 소식', 'm_gollyun'], ['r', '포모나', '과수원', 's_ami'], ['g', '디오니소스', '포도주와 광기', 'm_gaebang'], ['r', '벨로나', '싸움의 여신', 's_hyeolgyo'], ['g', '헤파이스토스', '대장간의 불', 'smith'],
  ['g', '아르테미스', '달과 사냥', 's_mudang'], ['n', '티르', '늑대에게 내준 한 손', 'm_jeomchang'], ['r', '파우누스', '숲과 예언', 'm_nokrim'], ['g', '데메테르', '곡식과 기다림', 's_nokrim'], ['n', '니요르드', '항구와 바람', 'm_haenam'], ['g', '아폴론', '해와 음악과 예언', 'm_hwasan'],
  ['r', '미네르바', '슬기와 솜씨', 's_hyeongsan'], ['n', '발드르', '겨우살이만 빼고 다 사랑한 빛', 'm_mudang'], ['g', '아레스', '피 끓는 싸움', 'm_hyeolgyo'], ['n', '헤임달', '무지개다리의 파수', 'm_sorim'], ['r', '사투르누스', '씨뿌림과 시간', 'master'], ['r', '야누스', '두 얼굴의 문', 'm_ami']];
const HIGH = [
  ['g', '포세이돈', '바다와 지진', 'm_haenam', 'yin'], ['n', '프레이야', '사랑과 전사의 절반', 's_hwasan', 'blade'], ['r', '마르스', '로마의 창', 'm_hyeolgyo', 'fire'], ['n', '토르', '천둥의 망치', 'm_nokrim', 'fist'], ['r', '유노', '하늘의 여왕', 's_magyo', 'fire'],
  ['g', '하데스', '보이지 않는 왕', 'm_magyo', 'yin'], ['g', '제우스', '번개를 쥔 하늘의 왕', 'master', 'blade'], ['n', '오딘', '눈 하나로 산 지혜', 'm_jeonjin', 'yin'], ['x', '카오스', '맨 처음의 틈', 'self', 'yin']];
export const MYTH = { g: '그리스', r: '로마', n: '북유럽', x: '모든 신화의 앞' };
const EL = ['blade', 'yin', 'fire', 'fist', 'venom'], MV = [['fan', 'leap', 'graves'], ['orbs', 'beam', 'call'], ['leap', 'fan', 'beam'], ['graves', 'orbs', 'leap']], HUMAN = /^(?:[sm]_|m?hero|inn$|smith$|healer$|merchant$|master$|granny$|seolha|yeonhwa|yahui|saran|heukgyo|jinryeong|jeok|mukryeon|gumiho|captain|cheonma|baekgol|self)/;
const big = { demon: 2.6, cthulhu: 3, dragon: 3, spider: 3.4, bee: 3.4, tall: 2, treant: 2.2, bull: 1.7, stag: 2.2, husky: 2.6, yeti: 2.6, snake: 3.2, cactus: 2.6, alien: 2.2, ghost: 2.8, skelwar: 2, jiangshi: 2, pig: 3, trex: 1.5, warlord: 1.6, pirate: 1.7, assassin: 1.6, cultist: 1.7, bat: 3 };
/** 층 번호가 곧 이름표다. 처음 꺾은 층계의 주인은 제자가 된다 */
function lord(n, name, t, m, e, tint, s, hp, k = {}) { const human = HUMAN.test(m), far = s ?? (human ? 1.32 : big[m] ?? 1.6); FOES['tw_g' + n] = { n: name, t, m: m === 'm_gaebang' ? 'mhero2' : m, e, boss: 1, hp, atk: 2.5, sp: human ? 5.9 : 5.2, r: human ? 3 : 1.7, clip: human ? ['slash', 'sliceD', 'spin', 'slam'][n % 4] : CLIP[m] ?? 'attack', s: far, moves: [...MV[n % 4], ...(n % 10 ? [] : ['call', 'graves'])], tint, ...(FLY.has(m) || m === 'dragon' ? { float: 0.6 } : {}), ...k }; if (!human && !/^mech/.test(m)) FOES['tw_g' + n].r = m === 'trex' || m === 'tricera' ? 3.2 : 1.7; if (/^mech|bot_big/.test(m)) FOES['tw_g' + n].r = 2.6; return 'tw_g' + n; }
/** 탑의 층계 90개(101층부터): [이름, 설명, 무리, 다섯째 층의 문지기, 열째 층의 주인, 풍경] */
export const SKYS = [];
ALIEN.forEach(([n, sub, set, a, b], i) => { const f = 101 + i * 10; SKYS.push([n, sub, SETS[set], lord(f + 4, a[0], a[1], a[2], a[3], a[4], a[5], 205), lord(f + 9, b[0], b[1], b[2], b[3], b[4], b[5], 290), 'hva' + i % 3]); });
DEVIL.forEach(([sin, nm, place, m, e], i) => { const f = 201 + i * 10, a = AID[i % AID.length]; SKYS.push([place, `${sin}의 마왕이 다스리는 층계`, SETS['d' + i % 3], lord(f + 4, `${sin}의 ${a[0]}`, `${sin}의 마왕을 섬기는`, a[1], a[2], RED, null, 210), lord(f + 9, `${sin}의 마왕 ${nm}`, `사람이 두고 간 ${sin}에서 태어난`, m, e, i % 2 ? VIO : RED, null, 300, i === 29 ? { hp: 340 } : {}), 'hvd' + i % 3]); });
const TN = { g: W, r: GOLD, n: ICE, x: [0.45, 0.42, 0.9] }, LOOK = { g: 'hvg', r: 'hvr', n: 'hvn' }, SN = { g: ['돌기둥의 신역', '올리브 언덕', '파도 신전'], r: ['붉은 회랑', '화덕의 거리', '개선문 너머'], n: ['물푸레나무 가지', '오로라 여울', '서리 연회장'] };
for (let i = 0; i < 40; i++) { const f = 501 + i * 10, a = LOW[i * 2], b = LOW[i * 2 + 1], k = b[0], mk = (n, x, hp) => lord(n, `${x[1]}`, `${MYTH[x[0]]}, ${x[2]}의 신`, x[3], EL[(n / 5) % 5 | 0], TN[x[0]], null, hp); SKYS.push([`${b[1]}의 ${SN[k][i % 3]}`, `${b[2]}${josa(b[2], '을', '를')} 맡은 신의 층계`, SETS[k + i % 2], mk(f + 4, a, 215), mk(f + 9, b, 310), LOOK[k]]); }
for (let i = 0; i < 9; i++) { const f = 901 + i * 10, a = MID[i * 2], b = MID[i * 2 + 1], k = b[0], mk = (n, x, hp) => lord(n, x[1], `${MYTH[x[0]]}, ${x[2]}의 신`, x[3], EL[(n / 5) % 5 | 0], TN[x[0]], 1.42, hp); SKYS.push([`${b[1]}의 궁전`, `${b[2]}${josa(b[2], '을', '를')} 맡은 신의 자리`, SETS[i % 2 ? 'z0' : k + 1], mk(f + 4, a, 235), mk(f + 9, b, 330), LOOK[k]]); }
HIGH.forEach(([k, n, t, m, e], i) => lord(991 + i, n, i < 8 ? `${MYTH[k]}, ${t}` : t, m, e, TN[k], i < 8 ? 1.55 : 1.7, i < 8 ? 360 + i * 20 : 800, { moves: i < 8 ? ['leap', 'fan', 'beam', 'orbs', 'graves'] : ['leap', 'beam', 'fan', 'orbs', 'graves', 'call'], sp: i < 8 ? 6.2 : 6.9, atk: i < 8 ? 2.7 : 3.0 }));
SKYS.push(['하늘의 끝', '아홉 자리에 아홉 신이 앉아 있다', SETS.z1, 'tw_g995', 'tw_g999', 'hvz']);
export const GODS = [...LOW, ...MID, ...HIGH].map((x) => x[1]), KINGS = DEVIL.map((x) => x[0]);
/** 받침이 있으면 앞의 것, 없으면 뒤의 것 */
export function josa(w, a, b) { const c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? ((c - 0xac00) % 28 ? a : b) : b; }
/** 층의 큰 마디 */
export const REALM = [[1, '심연의 탑'], [101, '별들의 층계'], [201, '서른 마왕'], [501, '작은 신들'], [901, '이름난 신들'], [991, '하늘의 끝']];
/** 층의 세기. 100층까지는 사람의 단, 그 위로는 신급의 단과 나란히 간다 */
export const floorLv = (n) => Math.round(n <= 100 ? 3 + n * 0.9 : Math.min(n, 93 + (n - 100) * 1.05));
export const partOf = (n) => REALM.findLastIndex(([f]) => n >= f);

// ── 회귀
export const loopFresh = () => ({ loop: 0, best: 0, marks: {}, ended: 0 });
export const peak = (T) => Math.max(T.top, T.best || 0);
/** 적의 힘: 회귀할 때마다 체력 15%와 조금 더, 공격 12%씩 */
export const foeLoop = (r) => [1 + 0.15 * r + 0.004 * r * r, 1 + 0.12 * r];
/** 나의 신격: 백 층 너머에서 층계를 하나 깰 때마다, 그리고 회귀할 때마다 몸과 칼에 함께 곱해진다 */
export const soul = (T) => (1 + 0.006 * Math.max(0, Math.floor(Math.min(PEAK + 1, peak(T) + (peak(T) >= PEAK ? 1 : 0)) / 10) - 10)) * (1 + 0.08 * (T.loop || 0));
const EDGE = [100, 200, 500, 900, 990, PEAK];
/** 기억 걷기: 지난 생에 오른 층은 회귀한 수만큼 건너뛴다. 마디마다 한 번은 서서 싸운다 */
export function nextFloor(T, n) { const r = T.loop || 0; if (n >= PEAK) return PEAK; if (!r || n + 1 > (T.best || 0)) return n + 1; const s = Math.min(50, 1 + r); return Math.min(n + s, EDGE.find((e) => e > n), Math.max(n + 1, T.best)); }
/** 갈림길에서 내밀 다음 층 */
export const upNext = (T) => { const at = T.at || 1; return at > T.top ? Math.min(at, nextFloor(T, T.top)) : at === T.top ? nextFloor(T, at) : at; };
/** 다음 큰 마디. 회귀한 뒤에는 여기까지 묻지 않고 걸을 수 있다 */
export const edgeOf = (n) => EDGE.find((e) => e >= n) ?? PEAK;
/** 회귀의 각인: 돌아갈 때마다 하나씩 새긴다 */
export const MARKS = { fang: ['첫 칼의 기억', '공격력 +3%', { atk: 0.03 }], bone: ['부러졌던 뼈', '최대 체력 +4%', { hp: 0.04 }], eye: ['빗나간 화살', '치명타 피해 +4%', { critd: 0.04 }], hand: ['놓친 손', '무공 재사용 시간 -0.4%', { cdr: 0.004 }], heart: ['식지 않은 밥', '회복 +0.05%', { regen: 0.0005 }], shell: ['막아 선 등', '방어 +4%', { def: 0.04 }] };
export function markOffer(r) { const l = Object.keys(MARKS), o = []; while (o.length < 3) o.push(l.splice(Math.floor(r() * l.length), 1)[0]); return o; }
export function loopBuff(T) { const o = {}; for (const [k, n] of Object.entries(T.marks || {})) for (const b in MARKS[k]?.[2]) o[b] = (o[b] || 0) + MARKS[k][2][b] * n; return o; }
export const canLoop = (T) => T.top >= PEAK && (T.loop || 0) < LOOPS;
/** 카오스를 꺾은 뒤 탑이 솟기 전으로 돌아간다. 층만 처음으로, 몸과 사람과 기억은 남는다 */
export function regress(g, mark) { const T = g.tower; if (!canLoop(T)) return false; T.best = PEAK; T.loop++; T.top = 0; T.at = 1; T.pro = 1; delete T.seen.p1; if (MARKS[mark]) T.marks[mark] = (T.marks[mark] || 0) + 1; g.free.hero = (g.free.hero || 0) + 1; g.fit(); return true; }
