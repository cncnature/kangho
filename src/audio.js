// 소리판: 소리책(sfx.js)에서 구운 파형을 적이 있는 자리에 놓고, 큰 홀의 울림과 음악을 함께 섞는다.
import { BOOK, SR, bake, hall, nameOf } from './sfx.js';
/** public/music 에 실제로 있는 곡. 새 곡을 넣으면 여기에 이름을 더한다 */
const HAVE = new Set(['title', 'town', 'murim', 'boss', 'seoul', 'tower', 'lord', 'invasion', 'demon', 'gods', 'guild', 'war', 'ending']);
/** 싸움 곡은 조용한 앞머리를 건너뛰고 크게 몰아치는 데(초)부터 시작한다. 되풀이될 때는 처음부터 다 흐른다 */
const FROM = { boss: 104, lord: 64, war: 66, gods: 57, demon: 51, invasion: 90, murim: 69 };
/** 자리마다 듣고 싶은 곡의 순서. 앞의 곡이 없으면 다음 곡을, 아무것도 없으면 합성한 관현악을 듣는다 */
const TRACKS = { title: ['title', 'seoul'], town: ['town'], field: ['murim'], boss: ['boss', 'lord'], seoul: ['seoul'], tower: ['tower'], lord: ['lord'], invasion: ['invasion'], demon: ['demon'], gods: ['gods', 'tower'], guild: ['guild', 'seoul'], war: ['war', 'lord'], ending: ['ending', 'gods', 'seoul'] };
/** 합성 관현악: 한 박의 길이, 힘(0 고요 ~ 3 결전), 네 마디의 화음 자리 */
const SCORE = { title: [0.2, 1, [0, -4, 3, -2]], town: [0.26, 0, [0, -4, 3, -2]], field: [0.16, 1, [0, -4, 3, -2]], boss: [0.125, 3, [0, 1, -4, -2]], seoul: [0.18, 1, [0, 3, -4, -2]], tower: [0.14, 2, [0, 0, -4, -2]], lord: [0.12, 3, [0, 1, -4, -5]], invasion: [0.125, 3, [0, 0, 3, -4]], demon: [0.15, 3, [0, -1, -4, -5]], gods: [0.2, 2, [0, -4, 3, 5]], guild: [0.2, 1, [3, -2, 0, -4]], war: [0.115, 3, [0, -4, -2, 0]], ending: [0.24, 1, [3, -2, 0, -4]] };
/** 먼저 구울 순서: 싸움에 자주 나는 소리부터 */
const ORDER = (() => { const f = ['ui', 'hit', 'swing', 'crit', 'kill', 'dash', 'ouch', 'scoop', 'loot', 'cast_blade', 'cast_fist', 'cast_fire', 'level', 'gate'], a = [...f, ...Object.keys(BOOK).filter((k) => !f.includes(k))], r = []; for (const k of a) r.push([k, 0]); for (const k of a) for (let i = 1; i < BOOK[k][3]; i++) r.push([k, i]); return r; })();
/** 잇달아 날 때 사이에 두는 시간(ms). 떼로 맞을 때 소리가 뭉개지지 않게 한다 */
const GAP = { hit: 45, kill: 60, crit: 80, swing: 80, threat: 160, scoop: 60, level: 1200 };
const MAX = 26, NEAR = 14;
/** 소리 없는 반 초짜리 WAV */
const QUIET = () => { const n = 4000, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), t = (o, x) => [...x].forEach((c, i) => { b[o + i] = c.charCodeAt(0); }); t(0, 'RIFF'); d.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); t(36, 'data'); d.setUint32(40, n, true); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); };
export class Sound {
  constructor() { this.vol = 0.7; this.music = true; this.space = 'ear'; this.lite = false; this.last = {}; this.mood = 'title'; this.step = 0; this.on = null; this.miss = {}; this.bank = new Map(); this.live = 0; this.me = [0, 0, 0, 1]; }
  /** 소리를 미리 굽는다. 다른 일꾼에게 맡기고, 그럴 수 없는 곳에서는 짬짬이 하나씩 굽는다 */
  load() { if (this.loading) return; this.loading = true; const put = (k, i, b) => { const a = new AudioBuffer({ length: b.length, sampleRate: SR, numberOfChannels: 1 }); a.copyToChannel(b, 0); if (!this.bank.has(k)) this.bank.set(k, []); this.bank.get(k)[i] = a; }; const slow = () => { const q = ORDER.filter(([k, i]) => !this.bank.get(k)?.[i]), go = () => { const n = q.shift(); if (!n) return; put(...n, bake(...n)); setTimeout(go, 40); }; go(); }; try { const w = new Worker(new URL('./sfx.worker.js', import.meta.url), { type: 'module' }); w.onmessage = (e) => { if (e.data.end) w.terminate(); else put(e.data.k, e.data.i, e.data.b); }; w.onerror = () => { w.terminate(); slow(); }; w.postMessage(ORDER); } catch { slow(); } }
  /** 소리에 탈이 나도 놀이는 멈추지 않는다. 까닭은 한 번만 남긴다 */
  safe(f) { try { f(); } catch (e) { if (!this.bad) console.warn('소리를 내지 못함', e); this.bad = true; } }
  /** 손짓마다 부른다. 아이폰은 손짓 안에서만 소리를 열어 주고, 전화나 화면 잠금 뒤에는 닫힌 채로 둔다 */
  start() { if (!this.rest) this.safe(() => (this.c ? this.wake() : this.open())); }
  /** 닫힌 소리를 다시 연다. 세 번 손짓해도 안 열리면 소리판을 새로 만든다 */
  wake() {
    const c = this.c, n = performance.now(), again = () => { this.clk = null; c.resume()?.catch?.(() => {}); }; this.media();
    if (c.state !== 'running') { if (n - (this.tryT ?? -1e9) > 1000) { this.tryT = n; if ((this.tries = (this.tries || 0) + 1) > 3) return this.renew(); } return again(); } this.tries = 0;
    // 열렸다면서 시각이 멈춰 있으면 껐다 켠다
    if (!this.clk) this.clk = [n, c.currentTime]; else if (n - this.clk[0] > 700) { if (c.currentTime === this.clk[1]) { this.clk = null; c.suspend().then(again).catch(() => {}); } else this.clk = [n, c.currentTime]; }
  }
  renew() { clearInterval(this.tm); this.c.close?.()?.catch?.(() => {}); this.c = this.on = this.old = this.clk = null; this.tries = this.live = 0; this.miss = {}; this.open(); }
  /** 아이폰의 무음 스위치는 웹 소리를 기본으로 끈다. 영상처럼 들리는 소리로 알린다. 그 기능이 없는 옛 아이폰(iOS 16 이전)은 소리 없는 곡을 틀어 같은 효과를 낸다 */
  media() {
    const N = globalThis.navigator; if (!N) return; if (N.audioSession) { try { if (N.audioSession.type !== 'playback') N.audioSession.type = 'playback'; } catch { /* 막힌 곳에서는 기본대로 */ } return; }
    if (!/iP(hone|ad|od)/.test(N.userAgent) && !(N.platform === 'MacIntel' && N.maxTouchPoints > 1)) return;
    const a = (this.hum ??= Object.assign(new Audio(QUIET()), { loop: true })); a.setAttribute('playsinline', ''); if (a.paused) a.play()?.catch?.(() => {});
  }
  /** 게임이 멈추거나 화면을 떠날 때 소리도 멈춘다 */
  hush(on) { this.safe(() => { this.clk = null; if (on) { this.c?.suspend()?.catch?.(() => {}); this.hum?.pause(); } else if (this.c) this.start(); }); }
  pause(on) { this.rest = on; this.hush(on); }
  /** 소리가 안 날 때 무엇이 막혔는지 */
  get report() { const c = this.c; return c ? `${{ running: '열림', suspended: '닫힘', interrupted: '다른 앱이 씀' }[c.state] ?? c.state}, ${c.sampleRate / 1000}kHz, 효과음 ${this.bank.size}/${Object.keys(BOOK).length}, 음악 ${!this.music ? '꺼짐' : this.on?.s ? this.on.k : this.on ? '받는 중' : '없음'}${this.bad ? ', 오류 있음' : ''}` : '아직 열지 않음'; }
  open() {
    this.media(); this.load(); const c = this.c = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }), G = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, F = (type, f, to) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.connect(to); return b; };
    // 마지막 문: 여러 소리가 겹쳐도 찢어지지 않게 누른다
    const l = c.createDynamicsCompressor(); l.threshold.value = -11; l.knee.value = 8; l.ratio.value = 12; l.attack.value = 0.003; l.release.value = 0.2; l.connect(c.destination); this.out = G(this.vol, l); this.fx = G(0.8, this.out); this.dk = G(1, this.out);
    // 큰 홀
    this.hall = G(1); try { /* 울림의 빠르기는 듣는 기기의 것과 같아야 한다. 다르면 브라우저가 거절한다 */ const h = hall(this.lite ? 1.5 : 2.4, c.sampleRate), hb = c.createBuffer(2, h[0].length, c.sampleRate); h.forEach((b, i) => hb.copyToChannel(b, i)); const cv = c.createConvolver(); cv.buffer = hb; cv.connect(G(0.9, this.out)); this.hall.connect(F('highpass', 160, cv)); } catch (e) { console.warn('울림 없이 소리를 냅니다', e); }
    // 음악 넓히기: 좌우의 차이만 키우고(가운데의 북과 저음은 그대로), 늦게 도는 소리를 등 뒤 양쪽에 놓는다
    this.tg = G(this.music ? 0.72 : 0); this.mg = G(this.music ? 0.7 : 0); const sum = G(1); this.tg.connect(sum); this.mg.connect(sum); sum.channelCount = 2; sum.channelCountMode = 'explicit'; sum.connect(this.dk); const sp = c.createChannelSplitter(2), mr = c.createChannelMerger(2), sd = F('highpass', 220, G(1)), L = G(0.5, sd), R = G(-0.5, sd); sum.connect(sp); sp.connect(L, 0); sp.connect(R, 1); this.wide = G(1, null); sd.connect(this.wide); this.wide.connect(G(0.2, null)).connect(mr, 0, 0); this.wide.connect(G(-0.2, null)).connect(mr, 0, 1); mr.connect(this.dk);
    if (!this.lite) for (const [ch, x, d] of [[0, -1, 0.023], [1, 1, 0.031]]) { const p = this.at(x * 2, 1.7, 'HRTF'), dl = c.createDelay(0.1), g = G(0.2, null); dl.delayTime.value = d; sp.connect(dl, ch); dl.connect(F('highpass', 320, F('lowpass', 5200, g))); g.connect(p); p.connect(this.dk); }
    this.next = c.currentTime + 0.1; this.tm = setInterval(() => this.sched(), 90);
  }
  /** 듣는 이를 가운데 두고 앞이 -z 인 자리에 소리를 놓는다 */
  at(x, z, model) { return new PannerNode(this.c, { panningModel: model, distanceModel: 'inverse', refDistance: 7, maxDistance: 60, rolloffFactor: 1.1, positionX: x, positionY: 0, positionZ: z }); }
  /** 듣는 자리와 보는 쪽 */
  ear(x, z, fx, fz) { const l = Math.hypot(fx, fz) || 1; this.me = [x, z, fx / l, fz / l]; }
  /** 세계의 자리를 귀에서 본 자리로: 오른쪽이 +x, 앞이 -z */
  hear(x, z) { const [X, Z, fx, fz] = this.me, dx = x - X, dz = z - Z; return [dz * fx - dx * fz, -(dx * fx + dz * fz)]; }
  set(v, m, s = this.space) { this.vol = v; this.music = m; this.space = s; if (this.c) { this.out.gain.value = v; this.mg.gain.value = m ? 0.7 : 0; this.tg.gain.value = m ? 0.72 : 0; } }
  gate(k, ms) { const n = performance.now(); if (n - (this.last[k] || 0) < ms) return false; this.last[k] = n; return !!this.c && this.c.state === 'running'; }
  /** 소리 하나를 낸다. p 에 자리(x, z)가 있으면 그쪽에서 들린다. o.rate 는 빠르기 */
  play(k, e, p, o) { this.safe(() => this.emit(k, e, p, o)); }
  emit(k, e, p, o = {}) {
    const n = nameOf(k, e); if (!n || !this.gate(n, GAP[n] ?? 90) || this.live >= MAX) return; const V = this.bank.get(n)?.filter(Boolean); if (!V?.length) return; const c = this.c, t = c.currentTime, [, , , , send, duck = 0] = BOOK[n], [x, z] = p?.x === undefined ? [0, 0] : this.hear(p.x, p.z), d = Math.hypot(x, z); if (d > 55) return;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = V[Math.floor(Math.random() * V.length)]; s.playbackRate.value = o.rate ?? 0.95 + Math.random() * 0.1; g.gain.value = (o.v ?? 1) * (0.88 + Math.random() * 0.12); s.connect(g); let tail = g;
    if (d > 1.2) { const f = c.createBiquadFilter(), pn = this.at(x, z, this.space === 'ear' && this.live < (this.lite ? 6 : NEAR) ? 'HRTF' : 'equalpower'); f.type = 'lowpass'; /* 멀거나 등 뒤에 있으면 조금 어둡다 */ f.frequency.value = 17000 / (1 + d / 16) * (z > 0 ? 1 - 0.4 * z / d : 1); const sd = c.createStereoPanner(); /* 낮은 소리는 귀가 방향을 잘 못 잡으므로 좌우를 조금 더 벌린다 */ sd.pan.value = 0.45 * x / d; g.connect(f).connect(pn).connect(sd); tail = sd; }
    tail.connect(this.fx); if (send) { const w = c.createGain(); w.gain.value = send * (1 + Math.min(1, d / 22)) * 0.8; tail.connect(w).connect(this.hall); } this.live++; s.onended = () => { this.live--; tail.disconnect(); }; s.start(t); if (duck) this.duck(duck, s.buffer.duration);
  }
  /** 큰 소리가 날 때 음악이 잠깐 물러선다 */
  duck(a, d) { const g = this.dk.gain, t = this.c.currentTime; if (t < (this.dt || 0) && a <= this.da) return; this.da = a; this.dt = t + d * 0.45; g.cancelScheduledValues(t); g.setTargetAtTime(1 - a, t, 0.025); g.setTargetAtTime(1, this.dt, 0.35); }
  /** 지금 자리의 곡으로 바꾼다. 새 곡이 준비될 때까지 앞 곡이 이어지고, 풀어 둔 곡은 하나만 남긴다. 합성 관현악이 필요 없으면 true */
  track() { const k = this.music ? (TRACKS[this.mood] || []).find((n) => HAVE.has(n) && !this.miss[n]) : null, c = this.c; if (this.on?.k !== k) { const old = this.on?.s ? this.on : this.old, n = this.on = k ? { k, t: c.currentTime } : null, end = () => { if (this.old?.s) { this.old.g.gain.setTargetAtTime(0, c.currentTime, 0.35); this.old.s.stop(c.currentTime + 2); } this.old = null; }; this.old = old; if (!k) end(); else fetch(`./music/${k}.mp3`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => (this.on === n ? c.decodeAudioData(b) : null)).then((b) => { if (this.on !== n) return; end(); const at = FROM[k] || 0; n.s = c.createBufferSource(); n.g = c.createGain(); n.s.buffer = b; n.s.loop = true; n.g.gain.value = 0; n.g.gain.setTargetAtTime(1, c.currentTime, at ? 0.12 : 0.5); n.s.connect(n.g).connect(this.tg); n.s.start(0, at); }).catch(() => { this.miss[k] = 1; if (this.on === n) { this.on = null; end(); } }); } return !!this.on && (!!this.on.s || !!this.old || c.currentTime - this.on.t < 5); /* 첫 곡을 받는 5초 동안은 조용히 기다린다 */ }
  /** 관현악의 한 음. 반음 k 만큼 옮기고 좌우의 자리에 앉힌다 */
  note(t, n, k, v, pan = 0, d = 9) { const b = this.bank.get(n)?.[0]; if (!b) return; const c = this.c, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(), w = c.createGain(); s.buffer = b; s.playbackRate.value = 2 ** (k / 12); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + d, 0.16); p.pan.value = pan; w.gain.value = BOOK[n][4] * (this.music ? 0.5 : 0); s.connect(g).connect(p); p.connect(this.mg); p.connect(w).connect(this.hall); s.onended = () => p.disconnect(); s.start(t); s.stop(t + Math.min(d + 1.2, b.duration / s.playbackRate.value)); }
  /** 곡 파일이 없을 때의 전쟁 서사곡: 첼로의 몰아치는 되풀이, 큰북, 현과 합창의 화음, 네 마디를 걸어 오르는 주제 */
  beat(t, s) { const [, pw, prog] = SCORE[this.mood], k = s % 16, bar = Math.floor(s / 16), q = prog[bar % 4], big = bar % 16 > 7, B = SCORE[this.mood][0] * 16; if (k === 0) { this.note(t, 'i_low', q, 0.7, 0, B); for (const [x, p] of [[0, -0.6], [7, 0.6], [q === 0 || q === -2 ? 3 : 4, 0]]) this.note(t, 'i_str', q + x - (q > 2 ? 12 : 0), 0.34, p, B); if (pw > 1 || big) this.note(t, 'i_cho', q + (q > 2 ? 0 : 12), 0.36, 0.2, B); }
    if (pw > 0 && (pw > 1 || k % 2 === 0)) this.note(t, 'i_stab', q + [0, 0, 12, 0, 7, 0, 12, 0, 0, 0, 12, 0, 7, 0, 3, 7][k] - (q > 2 ? 12 : 0), (k % 4 === 0 ? 0.5 : 0.28) * (pw > 1 ? 1 : 0.7), k % 2 ? 0.4 : -0.4); const H = pw > 2 ? { 0: 1, 3: 0.55, 6: 0.8, 8: 0.6, 10: 0.7, 12: 0.9, 13: 0.4, 14: 0.5, 15: 0.6 } : pw > 1 ? { 0: 1, 6: 0.6, 8: 0.5, 12: 0.8, 14: 0.4 } : pw ? { 0: 0.8, 8: 0.35, 11: 0.4 } : bar % 2 ? {} : { 0: 0.4 }; if (H[k]) this.note(t, 'i_taiko', k ? 3 : 0, H[k] * 0.62, k ? (k % 3 - 1) * 0.5 : 0);
    const T = [{ 0: 0, 8: 7 }, { 0: 8, 8: 7, 12: 3 }, { 0: 10, 8: 12 }, { 0: 14, 6: 12, 8: 10 }][bar % 4]; if (big && T[k] !== undefined) { this.note(t, 'i_low', T[k] + 12, 0.62, -0.2, B / 2); this.note(t, 'i_str', T[k], 0.4, 0.3, B / 2); } }
  sched() { const c = this.c; if (c.state !== 'running') return; if (this.track() || !this.music) { this.next = c.currentTime + 0.05; return; } if (this.next < c.currentTime - 0.5) this.next = c.currentTime + 0.05; while (this.next < c.currentTime + 0.25) { this.beat(this.next, this.step++); this.next += (SCORE[this.mood] || SCORE.field)[0]; } }
}
