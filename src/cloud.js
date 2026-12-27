// 어디서나 이어 하기: 아이디로 로그인하면 캐릭터를 서버에 맡기고 다른 기기에서 그대로 꺼낸다.
// 비밀번호는 기기 밖으로 나가지 않는다. 아이디와 비밀번호로 만든 긴 열쇠만 서버에 보낸다.
import { SECT_IDS } from './sim/sects.js';
const KEY = 'dongnyang-musou', ME = KEY + '-cloud', GAP = 60e3; const enc = new TextEncoder(), hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
export const cleanId = (s) => String(s).normalize('NFC').trim().toLowerCase();
/** 짧은 비밀번호도 받되 서버에는 긴 열쇠로 바꿔 보낸다 */
export async function keysOf(id, pw) { id = cleanId(id); const h = hex(await crypto.subtle.digest('SHA-256', enc.encode('ssangcheon:' + id))), k = await crypto.subtle.importKey('raw', enc.encode(String(pw).normalize('NFC')), 'PBKDF2', false, ['deriveBits']); return { email: `u${h.slice(0, 40)}@player.example.com`, password: hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(h), iterations: 210000 }, k, 256)) }; }
/** 짧은 지문. 마지막으로 맞춘 뒤에 바뀌었는지만 본다 */
export const mark = (s) => { let a = 0x811c9dc5, b = 5381; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b, 33) ^ c; } return `${s.length}.${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`; };
const played = (raw) => { try { return JSON.parse(raw).time || 0; } catch { return -1; } }, IDS = SECT_IDS.flatMap((s) => [s, s + ':m']), doc = (id) => id.replace(':', '_'), slot = (d) => d.replace('_', ':');
export class CloudError extends Error { constructor(code) { super(code); this.code = code; } }
export class Cloud {
  constructor(store, slots, cfg, { fetch: f = (...a) => fetch(...a), now = Date.now } = {}) { this.s = store; this.slots = slots; this.cfg = cfg; this.f = f; this.now = now; this.busy = null; this.at = 0; this.state = 'idle'; try { this.me = JSON.parse(store.get(ME)); } catch { this.me = null; } }
  get on() { return !!(this.cfg.apiKey && this.cfg.projectId); }
  get id() { return this.me?.id ?? null; }
  keep() { this.s.set(ME, JSON.stringify(this.me)); }
  async call(url, body, o = {}) { let r; try { r = await this.f(url, { method: body ? 'POST' : 'GET', ...o, headers: { ...(body ? { 'content-type': 'application/json' } : {}), ...o.headers }, body: body ? JSON.stringify(body) : undefined }); } catch { throw new CloudError('offline'); } const d = await r.json().catch(() => ({})); if (!r.ok) throw new CloudError(d.error?.status === 'FAILED_PRECONDITION' || d.error?.status === 'ALREADY_EXISTS' || r.status === 409 ? 'stale' : (d.error?.message || String(r.status)).split(' ')[0]); return d; }
  auth(k, body) { return this.call(`https://identitytoolkit.googleapis.com/v1/accounts:${k}?key=${this.cfg.apiKey}`, { ...body, returnSecureToken: true }); }
  /** 로그인. 처음 쓰는 아이디면 새로 만든다. 돌려주는 값: 새로 만들었으면 true */
  async login(id, pw) { id = cleanId(id); if (!id || !pw) throw new CloudError('empty'); const k = await keysOf(id, pw); let d, fresh = false; try { d = await this.auth('signInWithPassword', k); } catch (e) { if (!/INVALID_LOGIN|EMAIL_NOT_FOUND|INVALID_PASSWORD/.test(e.code)) throw e; try { d = await this.auth('signUp', k); fresh = true; } catch (x) { throw /EMAIL_EXISTS/.test(x.code) ? new CloudError('wrong') : x; } }
    if (this.me && this.me.uid !== d.localId) this.stash(); this.me = { id, uid: d.localId, rt: d.refreshToken, sync: this.me?.uid === d.localId ? this.me.sync : {}, day: {} }; this.tok = d.idToken; this.till = this.now() + (+d.expiresIn - 120) * 1000; this.keep(); return fresh; }
  async token() { if (this.tok && this.now() < this.till) return this.tok; const d = await this.call(`https://securetoken.googleapis.com/v1/token?key=${this.cfg.apiKey}`, { grant_type: 'refresh_token', refresh_token: this.me.rt }); this.me.rt = d.refresh_token; this.keep(); this.till = this.now() + (+d.expires_in - 120) * 1000; return (this.tok = d.id_token); }
  async db(path, body, o = {}) { return this.call(`https://firestore.googleapis.com/v1/projects/${this.cfg.projectId}/databases/(default)/documents/u/${this.me.uid}/${path}`, body, { ...o, headers: { authorization: 'Bearer ' + await this.token() } }); }
  fields(id, raw) { const i = this.slots.info(id, raw) ?? {}; return { fields: { d: { stringValue: raw }, lv: { integerValue: String(i.lv ?? 1) }, at: { integerValue: String(this.now()) }, t: { stringValue: i.title ?? '' } } }; }
  static read(d) { return { id: slot(d.name.split('/').pop()), raw: d.fields.d?.stringValue, lv: +(d.fields.lv?.integerValue ?? 1), at: +(d.fields.at?.integerValue ?? 0), t: d.fields.t?.stringValue ?? '', ver: d.updateTime }; }
  async all(path, q = '') { const out = []; let p = ''; do { const d = await this.db(`${path}?pageSize=100${q}${p ? '&pageToken=' + encodeURIComponent(p) : ''}`); out.push(...(d.documents ?? [])); p = d.nextPageToken; } while (p); return out; }
  took(id, raw, ver) { this.me.sync[id] = { v: ver, m: mark(raw) }; }
  /** 서버에 있던 것을 하루에 한 벌씩 따로 남긴다. 이 사본은 고치거나 지울 수 없다 */
  async past(id, raw, tag = new Date(this.now()).toISOString().slice(0, 10)) { if (!raw) return; try { await this.db(`hist?documentId=${doc(id)}_${tag}`, this.fields(id, raw)); } catch (e) { if (e.code !== 'stale') throw e; } }
  async push(id, raw, quick) { const s = this.me.sync[id], day = new Date(this.now()).toISOString().slice(0, 10); if (s && !quick && this.me.day[id] !== day) { const old = Cloud.read(await this.db(`save/${doc(id)}`)); if (old.ver !== s.v) throw new CloudError('stale'); await this.past(id, old.raw, day); this.me.day[id] = day; }
    /* 앞뒤 조건은 주소가 아니라 본문에 싣는다: 주소에 실은 시각은 Firebase 에뮬레이터가 읽지 못해 시험할 수 없다 */ const at = `projects/${this.cfg.projectId}/databases/(default)/documents`, d = await this.call(`https://firestore.googleapis.com/v1/${at}:commit`, { writes: [{ update: { name: `${at}/u/${this.me.uid}/save/${doc(id)}`, ...this.fields(id, raw) }, currentDocument: s ? { updateTime: s.v } : { exists: false } }] }, { headers: { authorization: 'Bearer ' + await this.token() }, keepalive: !!quick && raw.length < 20000 }); this.took(id, raw, d.writeResults[0].updateTime); this.keep(); }
  /** 서버와 기기를 맞춘다. 양쪽이 따로 바뀌었으면 더 오래 한 쪽을 잇고, 다른 쪽은 되살릴 수 있게 남긴다. skip 은 지금 하고 있는 칸 */
  sync() { return (this.syncing ??= (async () => { await this.busy?.catch(() => {}); this.busy = this.run(); try { return await this.busy; } finally { this.busy = this.syncing = null; } })()); }
  async run() { this.state = 'busy'; const out = { up: 0, down: 0 }; try { const far = Object.fromEntries((await this.all('save')).map(Cloud.read).map((x) => [x.id, x]));
    for (const id of IDS) { if (id === this.live) continue; /* 지금 하고 있는 칸은 beat 이 맡는다 */ const raw = this.slots.get(id), r = far[id], s = this.me.sync[id]; if (!raw && !r?.raw) { if (r) this.took(id, '', r.ver); continue; } if (!r) { delete this.me.sync[id]; await this.push(id, raw); out.up++; continue; } const mine = raw && s?.m !== mark(raw), theirs = s?.v !== r.ver;
      /* 다른 기기에서 지운 캐릭터. 맞춘 적이 있는 칸만 지우고, 아직 올리지 않은 것은 이전 저장에 남긴다 */ if (!r.raw && s && theirs) { if (mine) await this.past(id, raw, `d${this.now()}`); this.slots.drop(id); this.took(id, '', r.ver); out.gone = (out.gone || 0) + 1; continue; }
      if (raw === r.raw) { this.took(id, raw, r.ver); continue; } if (raw && !theirs && !mine) continue; if (!raw || !mine || (theirs && played(r.raw) >= played(raw))) { if (mine) await this.past(id, raw, `d${this.now()}`); this.slots.fresh(id); this.slots.put(id, r.raw); this.took(id, r.raw, r.ver); out.down++; } else { if (theirs && r.raw) { await this.past(id, r.raw, `d${this.now()}`); this.me.day[id] = new Date(this.now()).toISOString().slice(0, 10); } this.took(id, r.raw, r.ver); await this.push(id, raw); out.up++; } }
    this.keep(); this.state = 'ok'; this.at = this.now(); return out; } catch (e) { this.state = e.code === 'offline' ? 'offline' : 'error'; throw e; } }
  /** 하는 동안: 1분에 한 번 올린다. 다른 기기가 먼저 올렸으면 'stale' 을 돌려준다 */
  async beat(id, now = false) { if (!this.on || !this.me || this.busy || this.syncing || (!now && this.now() - this.at < GAP)) return null; const raw = this.slots.get(id); if (!raw || this.me.sync[id]?.m === mark(raw)) return null; this.at = this.now(); this.busy = this.push(id, raw, now); try { await this.busy; this.state = 'ok'; return 'ok'; } catch (e) { this.state = e.code === 'offline' ? 'offline' : 'error'; return e.code === 'stale' ? 'stale' : null; } finally { this.busy = null; } }
  /** 캐릭터를 계정과 이 기기에서 지운다. 계정에는 빈 저장을 두어 다른 기기에서 다시 올라오지 않게 하고, 지운 것은 이전 저장에 남긴다. 서버에 닿지 못하면 아무것도 지우지 않는다 */
  async remove(id) { if (this.on && this.me) { await this.sync(); const raw = this.slots.get(id); if (raw) { await (this.busy = (async () => { await this.past(id, raw, `d${this.now()}`); await this.push(id, '', true); })().finally(() => { this.busy = null; })); } } this.slots.drop(id); }
  /** 하던 캐릭터를 다른 기기에서 지웠다. 하던 데까지 이전 저장에 남기고 이 기기에서도 지운다 */
  async gone(id, far) { await this.past(id, this.slots.get(id), `d${this.now()}`); this.slots.drop(id); this.took(id, '', far.ver); this.keep(); }
  /** 처음부터 다시 하기 전에 지금 것을 이전 저장에 남긴다 */
  async over(id, raw) { if (this.on && this.me && raw) await this.past(id, raw, `d${this.now()}`); }
  /** 다른 기기의 저장과 부딪쳤을 때 고른 쪽으로 맞춘다 */
  async peek(id) { return Cloud.read(await this.db(`save/${doc(id)}`)); }
  async settle(id, far, useFar) { const raw = this.slots.get(id); await this.past(id, useFar ? raw : far.raw, `d${this.now()}`); this.took(id, far.raw, far.ver); if (useFar) { this.slots.fresh(id); this.slots.put(id, far.raw); this.keep(); } else await this.push(id, raw); }
  /** 이전 저장 목록과 되살리기 */
  async history() { return (await this.all('hist', '&mask.fieldPaths=lv&mask.fieldPaths=at&mask.fieldPaths=t')).map((d) => { const k = d.name.split('/').pop(), m = k.match(/^(.*)_([^_]+)$/); return { ...Cloud.read(d), key: k, id: slot(m[1]) }; }).filter((x) => IDS.includes(x.id)).sort((a, b) => b.at - a.at); }
  async revive(h) { const d = Cloud.read(await this.db(`hist/${h.key}`)), now = this.slots.get(h.id); if (now) await this.past(h.id, now, `d${this.now()}`); this.slots.fresh(h.id); this.slots.put(h.id, d.raw); await this.push(h.id, d.raw); }
  /** 나갈 때 이 계정의 캐릭터를 따로 치워 두어 다음 사람의 계정과 섞이지 않게 한다. 지우지는 않는다 */
  stash() { const p = `${KEY}@${this.me.uid.slice(0, 8)}:`; for (const id of IDS) for (const t of ['', '~']) { const k = `${KEY}:${id}${t}`, v = this.s.get(k); if (v) { this.s.set(p + id + t, v); this.s.del(k); } } const o = this.s.get(KEY); if (o) { this.s.set(p + 'old', o); this.s.del(KEY); } }
  async logout() { await this.sync(); this.stash(); this.me = null; this.tok = null; this.s.del(ME); }
}
