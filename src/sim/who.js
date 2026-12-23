// 주인공이 남자일 때의 이름과 말. 이야기는 하나로 두고 부르는 말만 바꾼다.
import { SECTS } from './sects.js'; import { STORY, ACTS } from './story.js';
/** 받침이 없는 "언니"를 받침 있는 "누님"으로 바꾸며 토씨를 맞춘다 */
const JOSA = { 를: '을', 가: '이', 는: '은', 와: '과', 로: '으로', 예: '이에', 니: '이니', 라: '이라', 야: '이야' };
const sis = [/언니(?:(를|가|는|와|로|예|니|라|야))?/g, (_, j) => '누님' + (j ? JOSA[j] : '')];
/** h: 이름, t: 별호, say: 바꿀 말. 새 이름은 받침이 같아서 토씨가 그대로 맞는다 */
export const MEN = {
  hwasan: { h: '백서준', say: [[/서린/g, '서준'], [/언니/g, '오라버니']] },
  mudang: { h: '유청우', say: [[/청하/g, '청우'], sis, [/자매/g, '남매'], [/도 쓰는 여자가/g, '도 쓰는 사내가']] },
  gollyun: { h: '소하진', say: [[/하린/g, '하진'], [/사저가/g, '사형이']] },
  ami: { h: '정한', t: '자비로운 의원', say: [[/정연/g, '정한'], [/의녀/g, '의원']] },
  hyeolgyo: { h: '사비현', say: [[/(?<!곡)비연/g, '비현'], [/딸(?!꾹)/g, '아들']] },
  jeomchang: { h: '양예준', say: [[/예린/g, '예준']] },
  gaebang: { h: '돌배', say: [[/달래(?!기)/g, '돌배'], sis] },
  sorim: { h: '혜천', say: [[/혜원/g, '혜천'], [/만두 넣은 여자/g, '만두 넣은 사내']] },
  jongnam: { h: '진한결', say: [[/소월/g, '한결']] },
  gongdong: { h: '마건', say: [[/마연/g, '마건'], [/언니/g, '오라버니']] },
  cheongseong: { h: '은시우', say: [[/나는 소소야\. 작고 작다는 뜻이래\. 우리 이름 좀 비슷하다\./g, '나는 시우야. 때맞춰 오는 비라는 뜻이래. 눈이랑 비니까 우리 이름 좀 비슷하다.'], [/은소소/g, '은시우'], [/은 소저/g, '은 공자'], [/계집애가/g, '꼬마가']] },
  hyeongsan: { h: '곡하온', say: [[/곡비연/g, '곡하온'], [/언니/g, '오라버니']] },
  haenam: { h: '해강', say: [[/해랑/g, '해강']] },
  jeonjin: { h: '능설후', say: [[/설화/g, '설후'], sis] },
  dangga: { h: '당소휘', say: [[/소희/g, '소휘']] },
  nokrim: { h: '임호건', say: [[/호연/g, '호건']] },
  magyo: { h: '설무현', say: [[/무연/g, '무현'], [/교주님은 여자/g, '교주님은 남자']] },
};
export const heroName = (sect, man) => (man ? MEN[sect].h : SECTS[sect].h);
export const heroTitle = (sect, man) => (man && MEN[sect].t) || SECTS[sect].t;
/** 저장 칸 이름: 여자는 문파 이름 그대로(예전 저장과 같다), 남자는 ":m"을 붙인다 */
export const slotOf = (sect, man) => sect + (man ? ':m' : '');
export const fromSlot = (id) => ({ sect: id.split(':')[0], man: id.endsWith(':m') });
const cache = {};
const said = (sect, t) => MEN[sect].say.reduce((s, [a, b]) => s.replace(a, b), t);
/** 거울 속의 나처럼 제 얼굴로 나오는 상대는 남자 모습으로. 아미의 상대는 사매 하은이라 그대로 둔다 */
const twin = (sect, id) => (id === 's_' + sect && sect !== 'ami' ? 'm_' + sect : id);
export function storyOf(sect, man) {
  if (!man) return STORY[sect]; if (cache[sect]) return cache[sect]; const f = (t) => said(sect, t), l = (x) => x.map(([w, t]) => [twin(sect, w), f(t)]);
  return cache[sect] = STORY[sect].map((q) => { const o = { ...q, n: f(q.n), title: f(q.title) }; if (q.what) o.what = f(q.what); if (q.boss) o.boss = twin(sect, q.boss); if (q.say) o.say = l(q.say); if (q.end) o.end = l(q.end); return o; });
}
export const actsOf = (sect, man) => (man ? ACTS[sect].map((t) => said(sect, t)) : ACTS[sect]);
