import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { unpack } from '../src/gfx/crowd.js'; import { compose } from '../src/gfx/hunter.js';
const bin = (n) => { const f = fs.readFileSync(new URL(`../public/m/${n}.bin`, import.meta.url)); return unpack(f.buffer.slice(f.byteOffset, f.byteOffset + f.length)); };
const men = fs.readdirSync(new URL('../public/m/', import.meta.url)).filter((f) => /^(m_|mhero)/.test(f)).map((f) => f.slice(0, -4));
test('현세의 남자 주인공은 누구나 머리가 짧고 관이나 긴 머리가 없다', () => {
  const body = bin('hx_m1'), nb = body.a.pos.length / 3; assert.equal(men.length, 19);
  for (const m of men) { const { a } = compose(body, bin(m), 0x58c8ff, true, fs.existsSync(new URL(`../public/m/f_${m}.bin`, import.meta.url)) ? bin('f_' + m) : null), n = a.pos.length / 3; let top = 0, back = 0;
    for (let i = nb; i < n; i++) { const [x, y, z] = a.pos.slice(i * 3, i * 3 + 3); assert.ok(Number.isFinite(x + y + z), m); top = Math.max(top, y); if (z < -0.1) back++; if (z < -0.02) assert.ok(y > 1.5, `${m} 뒷머리가 길다 ${y}`); assert.equal(a.col[i * 4 + 3], 0, '머리는 옷자락처럼 펄럭이지 않는다'); }
    assert.ok(top < 1.87, `${m} 높이 ${top}`); for (const i of a.idx) assert.ok(i < n); }
});
test('현세의 몸에는 망토처럼 긴 자락이 없다', () => { for (const k of ['m1', 'm2', 'm3', 'w1', 'w2', 'w3']) { const { a } = bin('hx_' + k); for (let i = 0; i < a.col.length; i += 4) assert.equal(a.col[i + 3], 0, k); } });
