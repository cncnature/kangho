// 괴이록: 만난 괴물과 신, 옛이야기 속 공략, 영물의 내단
import { BEASTS, FAMS, DAN, DANMAX, ODD, RARE, tierFor, nextStep, pages, beastBuff, STEPS, KINP, PAGE } from '../sim/beasts.js'; import { FOES, ZONES, ELEM } from '../sim/data.js'; import { effText } from './panels.js';
const P = (v) => (v * 100).toFixed(1).replace(/\.0$/, '') + '%';
/** 어디서 만나는가 */
const WHERE = {}; for (const z in ZONES) { if (ZONES[z].tower) continue; for (const t of ZONES[z].foes || []) if (FOES[t].beast) (WHERE[FOES[t].beast] ??= []).push(ZONES[z].n); for (const m of ODD[z] || []) (WHERE[m] ??= []).push(`${ZONES[z].n}(이따금)`); if (RARE[z]) (WHERE[RARE[z]] ??= []).push(`${ZONES[z].n}(아주 드묾)`); }
const FLOORS = {}; for (const t in FOES) if (t.startsWith('bo_')) (FLOORS[FOES[t].beast] ??= []).push(+t.slice(3)); const LOWF = { slime: 7, goblin: 7, yagwanggwi: 17, kobold: 27, gargoyle: 37, orc: 47, lizardman: 67, bloodjiang: 87, changgwi: 97 };
export const whereIs = (m) => [...(WHERE[m] || []), (FLOORS[m] || LOWF[m]) && `탑 ${(FLOORS[m] || [LOWF[m]]).join('층, ')}층`].filter(Boolean).join(', ');
export const Beasts = {
  beastTab(g, U) {
    const T = g.tower, f = FAMS[U.bf] ? U.bf : (U.bf = 'yo'), l = Object.keys(BEASTS).filter((m) => BEASTS[m].fam === f), id = l.includes(U.bm) ? U.bm : (U.bm = l.find((m) => T.book[m]) || l[0]), b = BEASTS[id], n = T.book[id] || 0, t = tierFor(T, id), nx = nextStep(T, id), met = Object.keys(BEASTS).filter((m) => T.book[m]).length, all = pages(T), buf = beastBuff(T), E = (e) => ELEM[e]?.k ?? '없음';
    return `<p>만난 것 <b>${met}/${Object.keys(BEASTS).length}</b> · 채운 단계 <b>${all}/${Object.keys(BEASTS).length * 3}</b> <small>한 단계마다 공격력과 체력 +${P(PAGE)}, 같은 갈래에게 주는 피해 +${P(KINP)}</small></p>${Object.keys(buf).length ? `<p class="up">${effText(buf)}</p>` : ''}
      <div class="sbt">${Object.entries(FAMS).map(([k, [nm]]) => `<button class="${k === f ? 'on' : ''}" data-m="y:f:${k}">${nm}</button>`).join('')}</div><p class="fine">${FAMS[f][1]}. 이 갈래에게 주는 피해 +${P(pages(T, f) * KINP)}</p>
      <div class="crw first"><div class="sg">${l.map((m) => { const k = tierFor(T, m), on = !!T.book[m]; return `<button class="hc ${m === id ? 'sel' : ''} ${on ? '' : 'un'}" data-m="y:m:${m}"><img src="p/b_${m}.webp" loading="lazy" alt=""><i class="pips">${'●'.repeat(k)}${'○'.repeat(3 - k)}</i><b>${on ? BEASTS[m].n : '모르는 것'}</b></button>`; }).join('')}</div>
      <div class="det sy scr ${n ? '' : 'un'}"><img src="p/b_${id}.webp" alt=""><h3>${n ? b.n : '아직 만나지 못했습니다'}</h3><small>만나는 곳: ${whereIs(id)}</small>${n ? `<p>${b.lore}</p><p class="sub">옛이야기의 공략</p><p>${b.tip}</p><p>약한 기운 <b>${T.weak[id] || t > 1 ? E(b.weak) : '아직 모름'}</b> · 강한 기운 <b>${t > 0 ? E(b.hard) : '아직 모름'}</b></p><p class="sub">벤 수 ${n.toLocaleString()}${nx ? ` <small>다음 단계 ${nx}</small>` : ' <small>모두 채웠습니다</small>'}</p>` : `<p>한 번 쓰러뜨리면 이야기와 공략이 적힙니다. 단계는 ${STEPS[b.k].join(', ')}마리에서 오릅니다.</p>`}${DAN[id] ? `<p class="sub">${DAN[id][0]} ${T.dan[id] || 0}/${DANMAX}</p><p>하나 먹을 때마다 ${effText(DAN[id][2])}. 두 세계에서 영원히 갑니다.</p>` : ''}</div></div>`; },
  beastDo(k, U) { const [, a, x] = k.split(':'); if (a === 'f') { U.bf = x; U.bm = null; } else U.bm = x; } };
/** 싸움에서 생기는 알림 */
export function beastEvent(e, { ui, snd, v, save }) {
  const n = e.type && FOES[e.type].n, L = (t, c = '#e8c8ff') => ui.log(t, c);
  if (e.t === 'omen') { v.foe(e.type).catch(() => {}); L(e.rare ? '맑은 기운이 땅에서 올라옵니다.' : e.type === 'bz_sangun' ? '산이 울립니다. 큰 범이 내려옵니다.' : '바람이 멎고 짐승들이 숨을 죽입니다.', '#d8a8ff'); }
  else if (e.t === 'odd') { v.foe(e.type).catch(() => {}); snd.play('boss'); ui.banner(e.rare ? `영물 ${n}` : `괴이 ${n}`, e.rare ? '아주 드문 영물입니다. 쓰러뜨리면 내단을 얻습니다.' : e.type === 'bz_sangun' ? '창귀를 부리던 범이 내려왔습니다.' : BEASTS[FOES[e.type].beast].tip, e.rare ? '#ffd070' : '#d8a8ff'); }
  else if (e.t === 'page') { if (e.first) { snd.play('quest'); L(`괴이록에 ${BEASTS[e.m].n}을(를) 적었습니다.`); } else { snd.play('level'); ui.banner(`괴이록: ${BEASTS[e.m].n} ${e.n}단계`, `공격력과 체력, ${FAMS[BEASTS[e.m].fam][0]}에게 주는 피해가 올랐습니다.`, '#d8a8ff'); } save(); }
  else if (e.t === 'dan') { snd.play('rank'); ui.banner(DAN[e.m][0], `${effText(DAN[e.m][2])}. 영원히 갑니다. (${e.n}/${DANMAX})`, '#ffd070'); save(); }
  else if (e.t === 'weak') { snd.play('crit'); L(`약점 발견: ${BEASTS[e.m].n}은(는) ${ELEM[e.e].k} 기운에 약합니다.`, '#ffe08a'); }
  else if (e.t === 'again') { snd.play('threat'); L(`${n}이(가) 다시 일어섰습니다.`, '#ff9a80'); } else if (e.t === 'rage') { snd.play('threat'); L(`${n}이(가) 날뜁니다.`, '#ff9a80'); }
  else if (e.t === 'head') { snd.play('ouch'); L('머리가 다시 돋았습니다. 불로 지져야 합니다.', '#ff9a80'); } else if (e.t === 'sear') { snd.play('burst'); L('벤 자리를 지졌습니다.', '#ffd070'); }
  else if (e.t === 'steal') { snd.play('ouch'); L(`야광귀가 엽전 ${e.n.toLocaleString()}냥을 훔쳐 달아납니다.`, '#ff9a80'); } else if (e.t === 'fled') L('야광귀를 놓쳤습니다.', '#b8b8c8');
  else if (e.t === 'hole') L(e.n < 7 ? `혼돈의 얼굴에 구멍 ${e.n}개` : '일곱 구멍이 모두 뚫렸습니다.', '#ffe08a'); else if (e.t === 'swap') { snd.play('dash'); L('꽃 자리가 바뀌듯 서 있던 자리가 바뀌었습니다.', '#ffb0c8'); } else if (e.t === 'gaze') snd.play('threat', 0, e, { rate: 1.3 }); }
