// 저장 칸: 문파마다 여자, 남자 하나씩. 예전의 하나뿐이던 저장은 제 문파 칸으로 한 번 옮기고 원본은 그대로 둔다
import { SECTS, SECT_IDS } from './sects.js'; import { placeOf } from './story.js'; import { storyOf, fromSlot, slotOf } from './who.js';
const KEY = 'dongnyang-musou';
const ALL = () => [...SECT_IDS, ...SECT_IDS.map((id) => id + ':m')];
export class Slots {
  constructor(store) { this.s = store; const o = this.old(); if (o && !this.get(o.id) && !this.s.get(this.key(o.id) + '!')) { const last = store.get(KEY + '-last'); this.put(o.id, o.raw); if (last) { store.set(KEY + '-last', last); this.on = null; } } }
  /** 문파 칸이 없던 때의 하나뿐인 저장 */
  old() { const raw = this.s.get(KEY); if (!raw) return null; try { const d = JSON.parse(raw), id = d.v === 1 ? 'gaebang' : slotOf(d.sect, d.man); return SECTS[fromSlot(id).sect] ? { id, raw } : null; } catch { return null; /* 읽을 수 없는 저장은 건드리지 않는다 */ } }
  key(id) { return `${KEY}:${id}`; }
  get(id) { return this.s.get(this.key(id)); }
  put(id, v) { this.s.set(this.key(id), v); if (this.on !== id) { this.on = id; this.s.set(KEY + '-last', id); } }
  del(id) { this.s.del(this.key(id)); }
  /** 캐릭터를 지운다. 첫 화면에서 되살릴 수 있게 한 벌 남기되, 더 멀리 간 사본이 이미 있으면 그쪽을 둔다. ! 는 예전의 하나뿐인 저장이 다시 살아나지 않게 하는 표시 */
  drop(id) { const k = this.key(id), now = this.info(id), old = this.info(id, this.s.get(k + '~')); if (now && !(old && (old.quest > now.quest || (old.quest === now.quest && old.lv > now.lv)))) this.fresh(id); this.s.set(k + '!', '1'); this.s.del(k); if (this.on === id) this.on = null; }
  /** 마지막에 하던 문파. 그 칸이 비었으면 남은 칸 */
  get last() { const l = this.s.get(KEY + '-last'); return l && this.get(l) ? l : ALL().find((id) => this.get(id)) ?? null; }
  /** 이어서 할 수 있는 모든 캐릭터. 방금 하던 캐릭터가 맨 앞 */
  list() { const last = this.last; return ALL().filter((id) => this.info(id)).sort((a, b) => (b === last) - (a === last)).map((id) => ({ id, ...this.info(id) })); }
  /** 처음부터 다시 하기 전에 지금 저장을 한 벌 남긴다 */
  fresh(id) { const v = this.get(id); if (v) this.s.set(this.key(id) + '~', v); }
  /** 지금 칸보다 앞서 있어서 되살릴 만한 저장 */
  lost() { const o = this.old(), l = ALL().map((id) => ({ id, raw: this.s.get(this.key(id) + '~') })).filter((x) => x.raw); if (o) l.push(o); return l.map((x) => ({ ...x, ...this.info(x.id, x.raw) })).filter((x) => { const n = this.info(x.id); return x.lv && (!n || x.quest > n.quest || (x.quest === n.quest && x.lv > n.lv)); }); }
  restore({ id, raw }) { this.fresh(id); this.put(id, raw); }
  info(id, raw = this.get(id)) { try { const d = JSON.parse(raw); if (!d) return null; const { sect, man } = fromSlot(id), l = storyOf(sect, man), n = Math.min(placeOf({ ...d, sect }), l.length - 1), q = l[n]; return { quest: n, lv: d.hero?.lv ?? 1, act: q.act + 1, title: q.title, done: q.t === 'free', pct: Math.floor(n / (l.length - 1) * 100) }; } catch { return null; } }
}
