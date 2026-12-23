// 저장 칸: 문파마다 여자, 남자 하나씩. 예전의 하나뿐이던 저장은 제 문파 칸으로 한 번 옮기고 원본은 그대로 둔다
import { SECTS, SECT_IDS } from './sects.js'; import { storyOf, fromSlot } from './who.js';
const KEY = 'dongnyang-musou';
export class Slots {
  constructor(store) { this.s = store; const old = store.get(KEY); if (old && !store.get(KEY + '-moved')) { try { const d = JSON.parse(old), id = d.v === 1 ? 'gaebang' : d.sect; if (SECTS[id]) { if (!this.get(id)) this.put(id, old); store.set(KEY + '-moved', '1'); } } catch { /* 읽을 수 없는 저장은 건드리지 않는다 */ } } }
  key(id) { return `${KEY}:${id}`; }
  get(id) { return this.s.get(this.key(id)); }
  put(id, v) { this.s.set(this.key(id), v); if (this.on !== id) { this.on = id; this.s.set(KEY + '-last', id); } }
  del(id) { this.s.del(this.key(id)); }
  /** 마지막에 하던 문파. 그 칸이 비었으면 남은 칸 */
  get last() { const l = this.s.get(KEY + '-last'); return l && this.get(l) ? l : [...SECT_IDS, ...SECT_IDS.map((id) => id + ':m')].find((id) => this.get(id)) ?? null; }
  info(id) { try { const d = JSON.parse(this.get(id)); if (!d) return null; const { sect, man } = fromSlot(id), l = storyOf(sect, man), q = l[Math.min(d.quest || 0, l.length - 1)]; return { lv: d.hero?.lv ?? 1, act: q.act + 1, title: q.title, done: q.t === 'free', pct: Math.floor((d.quest || 0) / (l.length - 1) * 100) }; } catch { return null; } }
}
