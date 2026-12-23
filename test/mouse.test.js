import test from 'node:test'; import assert from 'node:assert/strict';
import { Game, World } from '../src/sim/world.js'; import { Mouse } from '../src/sim/mouse.js';
const run = (w, m, s, held) => { let used = null; for (let i = 0; i < s * 30 && !used; i++) { const I = m.input(w, 1 / 30, held); used = I.use || null; w.step(1 / 30, I); w.ev.length = 0; } return used; };
test('땅을 한 번 누르면 그 자리까지 걸어가서 멈춘다', () => { const w = new World(new Game(1), 'town'); const m = new Mouse(); m.press(w, { x: 6, z: 10 }); run(w, m, 3, false); assert.ok(Math.hypot(w.P.x - 6, w.P.z - 10) < 0.6); assert.equal(m.active, false); });
test('마을 사람을 누르면 다가가서 말을 건다', () => { const w = new World(new Game(1), 'town'); const m = new Mouse(); m.press(w, { x: 0.3, z: -5.2 }); assert.equal(run(w, m, 6, false)?.id, 'master'); });
test('적을 누르면 다가가 공격하고, 떼면 멈춘다', () => { const w = new World(new Game(1), 'camp'); w.foes = []; const f = w.spawn('bandit', 0, -9, {}); const m = new Mouse(); m.press(w, { x: 0.4, z: -8.8 }); run(w, m, 6, false); assert.ok(f.hp < f.max); assert.equal(f.st === 'dead' || !w.foes.includes(f), true); assert.equal(m.active, false); });
test('막힌 곳을 눌러도 끝없이 걷지 않는다', () => { const w = new World(new Game(1), 'town'); w.solids = [[0, 5, 4]]; const m = new Mouse(); m.press(w, { x: 0, z: 5 }); run(w, m, 5, false); assert.equal(m.active, false); });
