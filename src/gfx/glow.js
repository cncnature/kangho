// 빛 번짐: 현세계의 네온과 이펙트가 번져 보이게 한다. 화질이 '높음'일 때만 켠다
import * as THREE from 'three'; import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'; import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'; import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'; import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'; import { Fx } from './fx.js';
export class Glow {
  constructor(r, scene, cam) { Object.assign(this, { r, scene, cam, on: false, use: false, w: 1, h: 1, px: 1 }); }
  set(use) { this.use = !!use; }
  size(w, h, px) { Object.assign(this, { w, h, px }); if (this.c) { this.c.setPixelRatio(px); this.c.setSize(w, h); } }
  render() { const go = this.on && this.use; Fx.lin.value = go ? 1 : 0; if (!go) { this.r.render(this.scene, this.cam); return; } if (!this.c) { const c = this.c = new EffectComposer(this.r, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); c.addPass(new RenderPass(this.scene, this.cam)); c.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.38, 0.45, 1.0)); c.addPass(new OutputPass()); this.size(this.w, this.h, this.px); } this.c.render(); } }
