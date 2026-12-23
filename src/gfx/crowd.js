// 무리 그리기: 같은 모델 수백 명을 한 번의 그리기 호출로 처리한다.
// 동작은 미리 구운 뼈 행렬을 텍스처에서 읽으므로 CPU는 위치와 프레임 번호만 넘긴다.
import * as THREE from 'three';

const TYPES = { Float32Array, Int8Array, Uint8Array, Uint16Array };
export const wind = { value: 0 };

export function unpack(buf) {
  const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), a = {};
  for (const [k, [off, len, type]] of Object.entries(head.a)) { const T = TYPES[type]; a[k] = new T(buf.slice(4 + n + off, 4 + n + off + len * T.BYTES_PER_ELEMENT)); }
  return { head, a };
}

export class Anim {
  constructor({ head, a }) {
    this.nb = head.bones.length; this.bones = head.bones; this.clips = head.clips; this.frames = head.frames; this.data = a.anim;
    const w = this.nb * 3; const t = this.tex = new THREE.DataTexture(a.anim, w, this.frames, THREE.RGBAFormat, THREE.HalfFloatType);
    t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  }
  /** 뼈 하나의 행렬을 CPU에서 읽는다 (무기 붙이기용) */
  bone(out, b, fa, fb, k) {
    const D = this.data, f = THREE.DataUtils.fromHalfFloat, A = (fa * this.nb + b) * 12, B = (fb * this.nb + b) * 12, e = out.elements;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c, x = f(D[A + i]); e[r + c * 4] = x + (f(D[B + i]) - x) * k; }
    e[3] = e[7] = e[11] = 0; e[15] = 1; return out;
  }
}

/** 한 개체의 동작 상태 */
export class Pose {
  constructor(anim) { this.anim = anim; this.clip = null; this.t = 0; this.speed = 1; this.prev = null; this.pt = 0; this.blend = 1; this.bs = 8; this.o = new Float32Array(8); }
  play(name, { speed = 1, restart = false, fade = 0.12, at = 0 } = {}) {
    const c = this.anim.clips[name]; if (!c) return this; this.speed = speed; if (this.clip === c && !restart) return this;
    this.prev = this.clip; this.pt = this.t; this.clip = c; this.name = name; this.t = at; this.blend = this.prev && fade > 0 ? 0 : 1; this.bs = 1 / Math.max(0.01, fade); return this;
  }
  get done() { return !this.clip.loop && this.t >= this.clip.d; }
  update(dt) { this.t += dt * this.speed; if (this.blend < 1) this.blend = Math.min(1, this.blend + dt * this.bs); }
  static fr(c, t, o, i) { const n = c.n; if (n <= 1) { o[i] = o[i + 1] = c.f; o[i + 2] = 0; return; } let x = c.loop ? ((t / c.d) % 1 + 1) % 1 * n : Math.min(1, Math.max(0, t / c.d)) * (n - 1); const a = Math.min(n - 1, x | 0); o[i] = c.f + a; o[i + 1] = c.f + (c.loop ? (a + 1) % n : Math.min(n - 1, a + 1)); o[i + 2] = x - a; }
  sample() { const o = this.o; Pose.fr(this.clip, this.t, o, 0); o[3] = this.blend; if (this.prev && this.blend < 1) Pose.fr(this.prev, this.pt, o, 4); else { o[4] = o[0]; o[5] = o[1]; o[6] = o[2]; } return o; }
}

const HEAD = /* glsl */`
attribute vec4 aSkin; attribute vec4 aW; attribute vec4 aCol;
attribute vec4 iPos; attribute vec4 iA; attribute vec4 iB; attribute vec4 iFx; attribute vec4 iTint;
uniform sampler2D uBones; uniform float uTime; varying vec4 vC; varying vec4 vFx; varying vec3 vTint; varying vec3 vWN; varying vec3 vWP2; varying float vH;
mat4 rowm(int b, int f){ vec4 a=texelFetch(uBones,ivec2(b*3,f),0),c=texelFetch(uBones,ivec2(b*3+1,f),0),d=texelFetch(uBones,ivec2(b*3+2,f),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 boneAt(float bf){ int b=int(bf+.5); mat4 m=rowm(b,int(iA.x+.5))*(1.-iA.z)+rowm(b,int(iA.y+.5))*iA.z; if(iA.w<.999){ mat4 q=rowm(b,int(iB.x+.5))*(1.-iB.z)+rowm(b,int(iB.y+.5))*iB.z; m=q*(1.-iA.w)+m*iA.w; } return m; }
mat4 skinM(){ mat4 m=boneAt(aSkin.x)*aW.x; if(aW.y>.01) m+=boneAt(aSkin.y)*aW.y; if(aW.z>.01) m+=boneAt(aSkin.z)*aW.z; if(aW.w>.01) m+=boneAt(aSkin.w)*aW.w; return m; }
mat3 instR(){ float c=cos(iPos.w),s=sin(iPos.w); float cp=cos(iB.w),sp=sin(iB.w); return mat3(c,0.,-s, 0.,1.,0., s,0.,c)*mat3(1.,0.,0., 0.,cp,sp, 0.,-sp,cp); }
`;
const BODY = /* glsl */`
  mat4 sk=skinM(); mat3 R=instR(); vec3 lp=(sk*vec4(position,1.)).xyz; float fl=aCol.a;
  vec3 transformed=R*(lp*iFx.x)+iPos.xyz;
  if(fl>.01){ float ph=iPos.x*1.7+iPos.z*2.3; float sp2=iFx.w; vec3 back=-(R*vec3(0.,0.,1.)); transformed+=(back*(sp2*.055)+vec3(0.,sp2*.012,0.))*fl*fl*iFx.x*1.6; transformed+=vec3(sin(uTime*2.3+ph+lp.y*4.),0.,cos(uTime*1.9+ph+lp.y*3.))*fl*(.022+sp2*.006)*iFx.x; }
`;
export function crowdMaterial(tex, { depth = false } = {}) {
  const m = depth ? new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }) : new THREE.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    s.uniforms.uBones = { value: tex }; s.uniforms.uTime = wind;
    s.vertexShader = HEAD + s.vertexShader;
    if (depth) { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', BODY); return; }
    s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal=instR()*(mat3(skinM())*normal);').replace('#include <begin_vertex>', BODY + 'vC=vec4(pow(aCol.rgb,vec3(2.2)),aCol.a); vFx=iFx; vTint=iTint.rgb; vWN=objectNormal; vWP2=transformed; vH=lp.y;');
    s.fragmentShader = 'varying vec4 vC; varying vec4 vFx; varying vec3 vTint; varying vec3 vWN; varying vec3 vWP2; varying float vH;\nfloat h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n' + s.fragmentShader
      .replace('#include <color_fragment>', 'if(vFx.z>.001 && h21(floor(gl_FragCoord.xy*.5))<vFx.z) discard; diffuseColor.rgb=vC.rgb*vTint;')
      .replace('#include <opaque_fragment>', `vec3 V2=normalize(cameraPosition-vWP2); float rim=pow(1.-clamp(dot(normalize(vWN),V2),0.,1.),3.); outgoingLight+=diffuseColor.rgb*.16; outgoingLight+=rim*vec3(.55,.62,.75)*(.25+.35*diffuseColor.rgb); outgoingLight=mix(outgoingLight,vec3(1.6,1.45,1.2),clamp(vFx.y,0.,1.)*.75);\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'crowd' + depth; return m;
}

const dyn = (n, s) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); return a; };
export class Crowd {
  constructor(geo, anim, max) {
    this.max = max; this.anim = anim; const g = this.geo = new THREE.InstancedBufferGeometry(); g.index = geo.index; for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
    this.P = dyn(max, 4); this.A = dyn(max, 4); this.B = dyn(max, 4); this.F = dyn(max, 4); this.T = dyn(max, 4);
    g.setAttribute('iPos', this.P); g.setAttribute('iA', this.A); g.setAttribute('iB', this.B); g.setAttribute('iFx', this.F); g.setAttribute('iTint', this.T); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, crowdMaterial(anim.tex)); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.customDepthMaterial = crowdMaterial(anim.tex, { depth: true }); this.n = 0;
  }
  begin() { this.n = 0; }
  add(x, y, z, yaw, pose, scale = 1, flash = 0, fade = 0, speed = 0, tint = WHITE, pitch = 0) {
    const i = this.n; if (i >= this.max) return; this.n++; const o = pose.sample(), k = i * 4;
    this.P.array[k] = x; this.P.array[k + 1] = y; this.P.array[k + 2] = z; this.P.array[k + 3] = yaw;
    this.A.array.set(o.subarray(0, 4), k); this.B.array.set(o.subarray(4, 7), k); this.B.array[k + 3] = pitch;
    this.F.array[k] = scale; this.F.array[k + 1] = flash; this.F.array[k + 2] = fade; this.F.array[k + 3] = speed;
    this.T.array[k] = tint[0]; this.T.array[k + 1] = tint[1]; this.T.array[k + 2] = tint[2];
  }
  end() { this.geo.instanceCount = this.n; this.mesh.visible = this.n > 0; for (const a of [this.P, this.A, this.B, this.F, this.T]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
  dispose() { this.geo.dispose(); this.mesh.material.dispose(); this.mesh.customDepthMaterial.dispose(); }
}
const WHITE = [1, 1, 1];

export function geometry(a) {
  const g = new THREE.BufferGeometry(); g.setIndex(new THREE.BufferAttribute(a.idx, 1)); g.setAttribute('position', new THREE.BufferAttribute(a.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(a.nor, 4, true));
  g.setAttribute('aCol', new THREE.BufferAttribute(a.col, 4, true)); g.setAttribute('aSkin', new THREE.BufferAttribute(a.si, 4)); g.setAttribute('aW', new THREE.BufferAttribute(a.sw, 4, true)); return g;
}
