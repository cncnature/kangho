// 모델 굽기 공용 함수: 여러 형식의 모델을 "정점색 + 뼈 4개 + 프레임별 뼈 행렬" 한 형식으로 바꾼다.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { MeshoptSimplifier } from 'meshoptimizer';
export const EXT = '/tools/ext/';
const V3 = THREE.Vector3, Q = THREE.Quaternion, M4 = THREE.Matrix4;
const gl = new GLTFLoader(), fl = new FBXLoader();
export async function load(p) {
  if (/fbx$/i.test(p)) { const o = await fl.loadAsync(EXT + encodeURI(p)); return { scene: o, animations: o.animations }; }
  return gl.loadAsync(EXT + p);
}
const texCache = new Map();
function pixels(tex) {
  if (texCache.has(tex)) return texCache.get(tex);
  const im = tex.image, c = new OffscreenCanvas(im.width, im.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
  const r = { w: im.width, h: im.height, d: x.getImageData(0, 0, im.width, im.height).data, flip: tex.flipY }; texCache.set(tex, r); return r;
}
/** 부위 하나: 정점 배열을 쌓는 통. 색은 sRGB 0..1, a = 바람에 날리는 정도 */
export class Soup {
  constructor() { this.p = []; this.c = []; this.si = []; this.sw = []; this.idx = []; }
  get n() { return this.p.length / 3; }
  v(p, c, w, flow = 0) { this.p.push(p.x, p.y, p.z); this.c.push(c[0], c[1], c[2], flow); const e = w.slice(0, 4); while (e.length < 4) e.push([0, 0]); const s = e.reduce((a, b) => a + b[1], 0) || 1; for (const [i, k] of e) { this.si.push(i); this.sw.push(k / s); } return this.n - 1; }
  tri(a, b, c) { this.idx.push(a, b, c); }
  quad(a, b, c, d) { this.idx.push(a, b, c, a, c, d); }
}
export const hex = (h) => { const c = new THREE.Color().setHex(h, THREE.LinearSRGBColorSpace); return [c.r, c.g, c.b]; };
/** 스킨 메시들을 bind 공간 월드 좌표로 모은다. opt.recolor(name,[r,g,b]) → 색 또는 null(버림), opt.boneMap(name) → 새 번호 */
export function collect(soup, scene, { boneIndex, recolor = (n, c) => c, only = null, tex = null, skip = null }) {
  scene.updateMatrixWorld(true);
  scene.traverse((m) => {
    if (!m.isMesh || !m.visible) return; if (only && !only(m.name)) return; if (skip && skip(m.name)) return;
    const g = m.geometry, P = g.attributes.position, U = g.attributes.uv, SI = g.attributes.skinIndex, SW = g.attributes.skinWeight, C = g.attributes.color;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const groups = g.groups.length && mats.length > 1 ? g.groups : [{ start: 0, count: Infinity, materialIndex: 0 }];
    const I = g.index; const p = new V3();
    for (const gr of groups) {
      const mat = mats[gr.materialIndex]; const map = tex || mat.map; const px = map ? pixels(map) : null; const base = mat.color.clone().getRGB({}, THREE.SRGBColorSpace);
      const seen = new Map(); const end = Math.min((I ? I.count : P.count), gr.start + gr.count);
      const get = (i) => { if (seen.has(i)) return seen.get(i);
        let c = [base.r, base.g, base.b]; if (px) { let u = U.getX(i), v = U.getY(i); u -= Math.floor(u); v -= Math.floor(v); if (px.flip) v = 1 - v; const o = (Math.min(px.h - 1, v * px.h | 0) * px.w + Math.min(px.w - 1, u * px.w | 0)) * 4; c = [px.d[o] / 255, px.d[o + 1] / 255, px.d[o + 2] / 255]; }
        if (C && !px) c = c.map((x, k) => x * C.getComponent(i, k));
        p.fromBufferAttribute(P, i); if (m.isSkinnedMesh) m.applyBoneTransform(i, p); p.applyMatrix4(m.matrixWorld); c = recolor(mat.name, c, p, m.name); if (!c) { seen.set(i, -1); return -1; }
        const w = []; if (SI && m.skeleton) for (let k = 0; k < 4; k++) { const x = SW.getComponent(i, k); if (x > 0.001) { const b = boneIndex(m.skeleton.bones[SI.getComponent(i, k)].name); const f = w.find((e) => e[0] === b); if (f) f[1] += x; else w.push([b, x]); } }
        else { let o = m; while (o && !o.isBone) o = o.parent; w.push([o ? boneIndex(o.name) : 0, 1]); }
        w.sort((a, b) => b[1] - a[1]); const r = soup.v(p, c, w, 0); seen.set(i, r); return r; };
      for (let k = gr.start; k < end; k += 3) { const a = get(I ? I.getX(k) : k), b = get(I ? I.getX(k + 1) : k + 1), d = get(I ? I.getX(k + 2) : k + 2); if (a >= 0 && b >= 0 && d >= 0) soup.tri(a, b, d); }
    }
  });
}
/** 줄이고, 부드러운 법선을 만들고, 바이트로 묶는다 */
export async function finish(soup, target = 0, crease = 48, fine = 1) {
  await MeshoptSimplifier.ready;
  // 위치+색으로 합치기
  const key = new Map(), remap = [], P = [], C = [], SI = [], SW = [];
  for (let i = 0; i < soup.n; i++) { const k = [0, 1, 2].map((j) => Math.round(soup.p[i * 3 + j] * 4000 * fine)).join() + '|' + [0, 1, 2, 3].map((j) => Math.round(soup.c[i * 4 + j] * 40 * (fine > 1 ? 6 : 1))).join();
    let r = key.get(k); if (r === undefined) { r = P.length / 3; key.set(k, r); P.push(...soup.p.slice(i * 3, i * 3 + 3)); C.push(...soup.c.slice(i * 4, i * 4 + 4)); SI.push(...soup.si.slice(i * 4, i * 4 + 4)); SW.push(...soup.sw.slice(i * 4, i * 4 + 4)); } remap[i] = r; }
  let idx = new Uint32Array(soup.idx.map((i) => remap[i])); { const o = []; for (let i = 0; i < idx.length; i += 3) if (idx[i] !== idx[i + 1] && idx[i + 1] !== idx[i + 2] && idx[i] !== idx[i + 2]) o.push(idx[i], idx[i + 1], idx[i + 2]); idx = new Uint32Array(o); }
  if (target && idx.length / 3 > target) { const [r] = MeshoptSimplifier.simplifyWithAttributes(idx, new Float32Array(P), 3, new Float32Array(C), 4, [0.6, 0.6, 0.6, 0.1], null, target * 3, 0.08, ['Permissive']); idx = r; }
  // 각도 기준 법선
  const nT = idx.length / 3, fn = new Float32Array(nT * 3), a = new V3(), b = new V3(), c = new V3(); const at = new Map();
  for (let t = 0; t < nT; t++) { a.fromArray(P, idx[t * 3] * 3); b.fromArray(P, idx[t * 3 + 1] * 3); c.fromArray(P, idx[t * 3 + 2] * 3); b.sub(a); c.sub(a); b.cross(c); fn.set([b.x, b.y, b.z], t * 3);
    for (let k = 0; k < 3; k++) { const i = idx[t * 3 + k], q = [0, 1, 2].map((j) => Math.round(P[i * 3 + j] * 2000 * fine)).join(); if (!at.has(q)) at.set(q, []); at.get(q).push(t); } }
  const out = new Map(), oP = [], oN = [], oC = [], oI = [], oW = [], oX = []; const cs = Math.cos(crease * Math.PI / 180), n = new V3();
  for (let t = 0; t < nT; t++) { a.fromArray(fn, t * 3); const al = a.length() || 1; for (let k = 0; k < 3; k++) { const i = idx[t * 3 + k], q = [0, 1, 2].map((j) => Math.round(P[i * 3 + j] * 2000 * fine)).join(); n.set(0, 0, 0);
    for (const u of at.get(q)) { b.fromArray(fn, u * 3); const bl = b.length() || 1; if (a.dot(b) / al / bl > cs) n.add(b); } n.normalize();
    const kk = i + '|' + Math.round(n.x * 20 * fine) + ',' + Math.round(n.y * 20 * fine) + ',' + Math.round(n.z * 20 * fine); let r = out.get(kk);
    if (r === undefined) { r = oP.length / 3; out.set(kk, r); oP.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); oN.push(n.x * 127, n.y * 127, n.z * 127, 0); for (let j = 0; j < 4; j++) { oC.push(Math.max(0, Math.min(255, Math.round(C[i * 4 + j] * 255)))); oI.push(SI[i * 4 + j]); oW.push(Math.round(SW[i * 4 + j] * 255)); } } oX.push(r); } }
  return { nv: oP.length / 3, nt: nT, pos: new Float32Array(oP), nor: new Int8Array(oN.map(Math.round)), col: new Uint8Array(oC), si: new Uint8Array(oI), sw: new Uint8Array(oW), idx: new Uint16Array(oX) };
}
const half = THREE.DataUtils.toHalfFloat;
export function packAnim(frames, nb) { const o = new Uint16Array(frames.length * nb * 12); let k = 0; for (const f of frames) for (const m of f) { const e = m.elements; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o[k++] = half(e[r + c * 4]); } return o; }
export function pack(head, arrays) { // [길이][머리 JSON][자료...] 4바이트 정렬
  let off = 0; head.a = {}; for (const [k, a] of Object.entries(arrays)) { off = (off + 3) & ~3; head.a[k] = [off, a.length, a.constructor.name]; off += a.byteLength; }
  let j = JSON.stringify(head); while (new TextEncoder().encode(j).length % 4) j += ' '; const hb = new TextEncoder().encode(j); const u = new Uint8Array(4 + hb.length + off); new DataView(u.buffer).setUint32(0, hb.length, true); u.set(hb, 4);
  for (const [k, a] of Object.entries(arrays)) u.set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength), 4 + hb.length + head.a[k][0]); return u;
}
/** 장면의 동작을 뽑는다 (모델 자신의 뼈대) */
export function sampleOwn(scene, animations, bones, inverses, clips, fps = 15, post = null) {
  const mix = new THREE.AnimationMixer(scene), frames = [], meta = {};
  for (const [name, src, o = {}] of clips) { const clip = animations.find((a) => a.name === src || a.name.split('|').pop() === src); if (!clip) { console.log('동작 없음', src); continue; }
    mix.stopAllAction(); const act = mix.clipAction(clip); act.reset().play(); const n = Math.max(1, Math.round(clip.duration * fps)); meta[name] = { f: frames.length, n, d: +(n / fps).toFixed(3), loop: !!o.loop };
    for (let i = 0; i < n; i++) { mix.setTime(Math.min(clip.duration - 1e-4, i / (o.loop ? n : Math.max(1, n - 1)) * clip.duration)); scene.updateMatrixWorld(true); frames.push(bones.map((b, k) => { const m = new M4().multiplyMatrices(b.matrixWorld, inverses[k]); return post ? post(m) : m; })); } }
  return { frames, meta };
}
