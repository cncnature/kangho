// 문파의 본산 열일곱 곳: 사는 짐승과 제자, 원수와 벗. 불러오면 FOES 와 ZONES 에 더해진다
import { FOES, ZONES } from './data.js'; import { SECTS, SECT_IDS } from './sects.js';
/** 세 원수, 벗 하나, 그리고 그 까닭 */
export const REL = {
  hwasan: { foe: ['jongnam', 'mudang', 'magyo'], ally: 'gaebang', side: '정파', why: ['섬서 땅의 두 산은 백 년째 서로의 기왓장을 센다', '천하제일검의 이름은 하나뿐이다', '봄을 뽑아 간 자들의 산'] },
  mudang: { foe: ['sorim', 'nokrim', 'hwasan'], ally: 'ami', side: '정파', why: ['무림의 첫자리에 방석은 하나뿐이다', '무당산 길목에서 통행세를 걷는 도적', '화려한 검은 부드러운 검을 비웃는다'] },
  gollyun: { foe: ['magyo', 'gongdong', 'dangga'], ally: 'jeonjin', side: '정파', why: ['서쪽 관문을 넘으려는 자들', '서역 길의 이정표를 서로 돌려 놓는다', '만년설삼을 두고 해마다 다툰다'] },
  ami: { foe: ['dangga', 'cheongseong', 'hyeolgyo'], ally: 'sorim', side: '정파', why: ['살리는 약과 죽이는 약이 한 밭에서 난다', '사천의 산봉우리를 반씩 갈랐다', '흘린 피를 거두는 자들'] },
  hyeolgyo: { foe: ['magyo', 'ami', 'gongdong'], ally: 'nokrim', side: '마도', why: ['한 뿌리에서 갈라져 성을 무너뜨린 자들', '피를 씻어 없애는 자들', '피 흘리는 주먹이 피를 무서워하지 않는다'] },
  jeomchang: { foe: ['haenam', 'hyeongsan', 'dangga'], ally: 'gollyun', side: '정파', why: ['남쪽 장삿길을 두고 배와 말이 다툰다', '해 뜨는 소리와 해 지는 가락의 다툼', '독 바른 화살촉의 값을 떼먹혔다'] },
  gaebang: { foe: ['nokrim', 'cheongseong', 'hyeolgyo'], ally: 'hwasan', side: '정파', why: ['얻어먹는 자와 뺏어 먹는 자', '개방의 귀와 청성의 눈이 같은 소문을 판다', '밥에 피를 섞는 자들'] },
  sorim: { foe: ['magyo', 'mudang', 'nokrim'], ally: 'ami', side: '정파', why: ['백 년을 이어 온 정마의 원수', '산문 앞 돌사자의 키를 서로 잰다', '시주 쌀 수레를 터는 자들'] },
  jongnam: { foe: ['hwasan', 'jeonjin', 'gongdong'], ally: 'mudang', side: '정파', why: ['섬서의 맹주 자리를 빼앗겼다', '한 산의 앞뒤를 나눠 쓰는 불편한 이웃', '갚을 돈이 누구에게 있는지 다툰다'] },
  gongdong: { foe: ['gollyun', 'jongnam', 'hyeolgyo'], ally: 'dangga', side: '정파', why: ['산문의 비석을 부순 발자국이 구름길로 이어졌다', '무거운 검이 빠른 주먹을 비웃었다', '주먹의 상처에서 피를 받아 갔다'] },
  cheongseong: { foe: ['ami', 'gaebang', 'dangga'], ally: 'hyeongsan', side: '정파', why: ['그림자를 사파라 부른 비구니들', '의뢰인의 이름을 길에서 판 자들', '같은 표적에 독이 먼저 닿았다'] },
  hyeongsan: { foe: ['haenam', 'jeomchang', 'magyo'], ally: 'cheongseong', side: '정파', why: ['파도 소리가 가락을 삼킨다', '징과 북으로 피리를 덮는다', '소리를 앗아 간 자들'] },
  haenam: { foe: ['jeomchang', 'nokrim', 'hyeongsan'], ally: 'jeonjin', side: '정파', why: ['뱃길을 막고 말길만 남기려 한다', '산도적이 바다까지 통행세를 걷는다', '섬의 노래를 제 곡이라 우긴다'] },
  jeonjin: { foe: ['jongnam', 'magyo', 'mudang'], ally: 'gollyun', side: '정파', why: ['한 산에 산문이 둘일 수는 없다', '봉인을 깨려는 자들', '도가의 맏이가 누구인지 아직 정하지 못했다'] },
  dangga: { foe: ['ami', 'cheongseong', 'nokrim'], ally: 'gongdong', side: '사파', why: ['약 이름이 붙은 독을 모두 거두어 갔다', '사천의 밤을 반씩 나눠 가진 사이', '약재 수레가 산길에서 사라진다'] },
  nokrim: { foe: ['gaebang', 'mudang', 'haenam'], ally: 'hyeolgyo', side: '사파', why: ['빈손끼리 만나면 더 크게 싸운다', '토벌대를 해마다 보내는 도사들', '바다의 길값을 저희끼리 정했다'] },
  magyo: { foe: ['sorim', 'gollyun', 'hyeolgyo'], ally: 'nokrim', side: '마도', why: ['백 년 전 대문을 부순 스님들', '돌아갈 길목을 지키는 구름', '떨어져 나간 피붙이가 가장 아프다'] } };
/** 두 문파의 사이: 원수(2), 벗(1), 그냥(0) */
export const tie = (a, b) => (a === b ? 1 : REL[a].foe.includes(b) || REL[b].foe.includes(a) ? 2 : REL[a].ally === b || REL[b].ally === a ? 1 : 0);
const KIND = { b: { hp: 1.05, atk: 1.05, sp: 5.2, r: 1.8 }, f: { hp: 0.8, atk: 0.95, sp: 5.2, r: 1.7, float: 0.8 }, j: { hp: 1.2, atk: 1.05, sp: 4.4, r: 1.7, bob: 1 }, h: { hp: 2.7, atk: 1.55, sp: 3.8, r: 2.3 }, g: { hp: 7.5, atk: 2.1, sp: 4.8, r: 3.3, big: 1 } };
/** [이름, 설명, 단계별 짐승 셋: id, 이름, 모델, 기운, 몸집, 물들임, 크기]. 맨 끝이 드물고 큰 것 */
const L = {
  hwasan: ['화산 연화봉', '매화가 눈처럼 지는 검의 산', ['plumstag', '매화 뿔사슴', 'stag', 'blade', 'h', [1.5, 0.8, 0.95]], ['plumbee', '꽃벌', 'bee', 'venom', 'f', [1.4, 0.8, 1.1]], ['plumogre', '꽃 먹는 거한', 'cyclops', 'fist', 'h', [1.4, 0.8, 1.0], 1.25]],
  mudang: ['무당산 자소궁', '검은 소나무와 흰 안개의 도량', ['crane', '흑백 두루미', 'penguin', 'yin', 'j', [1, 1.05, 1.1]], ['turtlesnake', '현무 뱀', 'snake', 'yin', 'b', [0.6, 0.8, 1.0], 1.3], ['stoneyin', '태극 석장군', 'skelwar', 'blade', 'h', [0.7, 0.8, 0.9], 1.2]],
  gollyun: ['곤륜 옥허봉', '구름이 발아래로 흐르는 설산', ['icewolf', '설산 늑대', 'husky', 'yin', 'b', [0.9, 1.1, 1.4]], ['icebat', '서리 박쥐', 'bat', 'blade', 'f', [0.7, 1.2, 1.8]], ['snowking', '만년 설인', 'yeti', 'yin', 'h', [0.85, 1.1, 1.4], 1.35]],
  ami: ['아미산 금정', '연꽃 위로 저녁빛이 고이는 절', ['monkeyfox', '금빛 여우', 'fox', 'fire', 'b', [1.5, 1.2, 0.6]], ['lotusfrog', '연못 두꺼비', 'frog', 'venom', 'b', [1, 0.85, 1.4], 1.5], ['lotustree', '연꽃 목신', 'treant', 'venom', 'h', [1.2, 0.85, 1.4], 1.1]],
  hyeolgyo: ['혈교 적월성', '붉은 달이 지지 않는 무너진 성', ['bloodbat', '흡혈 박쥐', 'bat', 'fire', 'f', [2, 0.5, 0.5]], ['bloodimp', '피 먹은 적귀', 'demon', 'fire', 'h', [1.6, 0.5, 0.5]], ['bloodtri', '핏빛 뿔짐승', 'tricera', 'fist', 'g', [1.8, 0.55, 0.55]]],
  jeomchang: ['점창 해맞이 벼랑', '새벽이 가장 먼저 닿는 칼바위', ['sunchick', '해닭', 'chick', 'fire', 'j', [1.3, 1, 0.7]], ['sunskull', '햇불 해골', 'skull', 'fire', 'f', [1.5, 1.1, 0.6]], ['sunbull', '타는 물소', 'bull', 'fire', 'h', [2.4, 1.1, 0.5], 1.1]],
  gaebang: ['개방 다리 밑 총타', '솥 하나에 천 명이 둘러앉는 곳', ['sewerrat', '쌀 도둑 쥐', 'rat', 'venom', 'b', [1.1, 1, 0.8], 1.5], ['fatpig', '살찐 도야지', 'pig', 'fist', 'j', [1.2, 0.95, 0.85]], ['drunkbear', '술독에 빠진 곰', 'panda', 'fist', 'h', [1.2, 1, 0.8], 1.3]],
  sorim: ['소림 나한전', '목탁과 곤봉 소리가 함께 나는 뜰', ['woodman', '나무 나한', 'jiangshi', 'fist', 'h', [1.5, 1.0, 0.6]], ['temple', '산문 지키는 개', 'wolf', 'fist', 'b', [1.4, 1.1, 0.8]], ['lionstone', '돌사자', 'stego', 'fist', 'g', [1.2, 1.15, 1.1], 0.85]],
  jongnam: ['종남 검총', '부러진 검이 숲을 이룬 산', ['swordghost', '검총의 넋', 'ghost', 'blade', 'f', [0.8, 1.0, 1.4]], ['ironskel', '쇠뼈 검객', 'skeleton', 'blade', 'b', [0.7, 0.85, 1.1]], ['ironbull', '무쇠 황소', 'bull', 'fist', 'h', [1.2, 1.5, 2.0], 1.2]],
  gongdong: ['공동 백권대', '주먹 자국이 벼랑을 덮은 곳', ['rockrat', '바위 다람쥐', 'rat', 'fist', 'b', [1.6, 0.9, 0.7], 1.6], ['terrafist', '진흙 권사', 'terra', 'fist', 'h', [1.2, 0.8, 0.7]], ['rockdino', '바위 등짐승', 'stego', 'fist', 'g', [1.4, 0.8, 0.6]]],
  cheongseong: ['청성 그림자 숲', '등불이 모두 초록빛인 밤의 산', ['nightcat', '밤여우', 'fox', 'venom', 'b', [0.35, 0.8, 0.7]], ['greenlamp', '초록 등불 귀신', 'ghost', 'venom', 'f', [0.5, 1.4, 1.0]], ['shadowtree', '그림자 목신', 'treant', 'yin', 'h', [0.45, 0.8, 0.75], 1.15]],
  hyeongsan: ['형산 회안루', '기러기가 돌아서며 우는 누각', ['songcrane', '춤추는 두루미', 'penguin', 'yin', 'j', [0.85, 1.25, 1.1]], ['bellghost', '종소리 귀신', 'ghost', 'yin', 'f', [0.8, 1.4, 1.1]], ['songstag', '가락 듣는 뿔사슴', 'stag', 'blade', 'h', [0.8, 1.3, 1.1], 1.2]],
  haenam: ['해남 파도섬', '밀물 때면 산문이 잠기는 섬', ['bluecrab', '푸른 집게', 'crab', 'fist', 'b', [0.4, 1.0, 1.8], 1.2], ['tidefrog', '밀물 두꺼비', 'frog', 'blade', 'b', [0.5, 1.0, 1.5], 1.7], ['deepone', '먼바다 물괴', 'cthulhu', 'yin', 'h', [0.6, 1.1, 1.6], 1.3]],
  jeonjin: ['전진 관성대', '일곱 별이 내려앉는 봉인의 탑', ['starwisp', '별 도깨비불', 'skull', 'yin', 'f', [0.8, 1.0, 1.9]], ['sealimp', '봉인된 꼬마 귀신', 'alien', 'yin', 'b', [0.9, 1.0, 1.7]], ['stardragon', '별 먹는 이무기', 'dragon', 'yin', 'h', [0.7, 0.9, 1.9], 1.5]],
  dangga: ['사천당가 만독원', '꽃마다 독이 있는 정원', ['poisonsnake', '일곱 걸음 뱀', 'snake', 'venom', 'b', [1.2, 0.6, 1.5], 1.2], ['poisonshroom', '웃음 버섯', 'mushroom', 'venom', 'j', [0.9, 0.7, 1.5]], ['poisonspider', '만독 거미', 'spider', 'venom', 'h', [0.8, 1.5, 0.5], 2.2]],
  nokrim: ['녹림 열여덟 산채', '나무 하나하나가 망루인 산', ['wildboar', '멧도야지', 'pig', 'fist', 'j', [0.7, 0.5, 0.4], 1.1], ['wildwolf', '산채 늑대', 'wolf', 'blade', 'b', [0.9, 0.8, 0.6]], ['mountaindino', '산군', 'tricera', 'fist', 'g', [1.3, 1.0, 0.6]]],
  magyo: ['천마신교 만마전', '왕좌가 비어도 불이 꺼지지 않는 궁', ['blackimp', '검은 적귀', 'demon', 'yin', 'b', [0.45, 0.35, 0.6]], ['darkeye', '만마의 눈', 'cthulhu', 'yin', 'f', [1.2, 0.4, 0.8], 0.8], ['demonrex', '마룡', 'raptor', 'fire', 'g', [0.6, 0.3, 0.5]]] };
const ARM = { jian: 'sliceD', dao: 'chop', spear: 'stab', great: 'slam', staff: 'spin', stick: 'chop', gauntlet: 'jab', dagger: 'stab', fan: 'sliceH', flute: 'cast', whisk: 'cast', scythe: 'sliceH', axe: 'slam', darts: 'sliceD', demon: 'slash' };
const GIRLARM = { ami: 'staff', hyeolgyo: 'dao' }; // 제자들이 드는 무기가 주인공과 다른 문파
export const HOMES = SECT_IDS.map((s) => 'h_' + s);
for (const s of SECT_IDS) {
  const [n, sub, ...mon] = L[s], w = GIRLARM[s] ?? SECTS[s].w; FOES['d_' + s] = { n: SECTS[s].n + ' 제자', e: SECTS[s].e, hp: 1.1, atk: 1.12, sp: 4.9, r: w === 'spear' || w === 'great' ? 2.4 : 2.0, clip: ARM[w], sect: s };
  for (const [id, name, m, e, k, tint, size] of mon) FOES[id] = { n: name, m, e, clip: m === 'jiangshi' ? 'raise' : m === 'terra' ? 'stab' : 'attack', ...KIND[k], tint, ...(size ? { s: size } : {}), ...(m === 'jiangshi' ? { hop: 1 } : {}) };
  ZONES['h_' + s] = { n, sub, lv: 12, R: 62, theme: 'h_' + s, home: s, foes: ['d_' + s, ...mon.map((x) => x[0])], boss: 's_' + s };
}
ZONES.arena = { n: '무림대회장', sub: '강호의 모든 깃발이 모이는 비무대', lv: 10, R: 25, theme: 'arena', arena: 1, foes: [], boss: null };
/** 이 문파의 사람이 이곳에 서면 누구와 싸우는가. 제 본산에서는 쳐들어온 원수들과 싸운다 */
export function dwellers(id, sect, act) {
  const z = ZONES[id], F = REL[sect].foe; if (!z.home) return act > 0 && !z.war && !z.arena ? ['d_' + F[(act + id.length) % 3]] : []; if (z.home !== sect) return z.foes; return ['d_' + F[0], 'd_' + F[1], ...z.foes.slice(1)]; }
export const chief = (id, sect) => { const z = ZONES[id]; if (z.home === sect) return 's_' + REL[sect].foe[0]; return z.boss === 'cheonma' && sect === 'magyo' ? 'jincheonma' : z.boss; };
