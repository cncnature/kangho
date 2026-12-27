import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BOOK, SR, bake, hall, nameOf } from '../src/sfx.js';
import { Sound } from '../src/audio.js';
const loud = (b) => { let e = 0, m = 0; const k = Math.exp(-1 / (0.12 * SR)); for (const x of b) { e = e * k + x * x * (1 - k); m = Math.max(m, e); } return Math.sqrt(m); };
test('모든 소리가 깨지지 않고 구워진다: 유한하고, 찢어지지 않고, 처음과 끝이 조용하다', () => {
  for (const [k, [d, , vol]] of Object.entries(BOOK)) { const b = bake(k); assert.equal(b.length, Math.ceil(d * SR), k); let top = 0; for (const x of b) { assert.ok(Number.isFinite(x), k); top = Math.max(top, Math.abs(x)); } assert.ok(top <= 1 && top > vol * 0.15, `${k} ${top}`); assert.ok(Math.abs(b.at(-1)) < 0.01, `${k} 끝`); }
});
test('같은 소리는 늘 같고, 벌마다 다르다', () => { assert.deepEqual(bake('hit', 0), bake('hit', 0)); assert.notDeepEqual(bake('hit', 0), bake('hit', 1)); });
test('큰 고비는 평타보다 확실히 크다', () => { const h = loud(bake('hit')); for (const k of ['ult', 'boss', 'burst', 'fx_meteor']) assert.ok(loud(bake(k)) > h * 1.1, k); assert.ok(loud(bake('ui')) < h); });
test('놀이가 부르는 이름은 모두 소리책에 있다', () => {
  const src = ['src/main.js', ...fs.readdirSync('src/ui').map((f) => 'src/ui/' + f)].map((f) => fs.readFileSync(f, 'utf8')).join('\n'), names = new Set([...src.matchAll(/(?:snd\.play|cb\.snd|\bsnd)\('([a-z]+)'/g)].map((m) => m[1])); names.delete('cast'); names.delete('fx');
  for (const k of names) assert.ok(nameOf(k), k); for (const e of ['fire', 'yin', 'blade', 'venom', 'fist', undefined]) assert.ok(nameOf('cast', e)); assert.equal(nameOf('fx', 'slash'), null); assert.equal(nameOf('i_low'), null);
});
test('적이 있는 쪽에서 들린다: 오른쪽은 +, 앞은 -', () => { const s = new Sound(); s.ear(10, 5, 0, -1); const at = (x, z) => s.hear(x, z).map((v) => Math.round(v * 1e6) / 1e6 + 0); assert.deepEqual(at(13, 5), [3, 0]); assert.deepEqual(at(10, 1), [0, -4]); assert.deepEqual(at(10, 9), [0, 4]); s.ear(0, 0, 2, 0); assert.deepEqual(at(0, 3), [3, 0]); assert.deepEqual(at(5, 0), [0, -5]); });
test('홀의 울림은 좌우가 다르고 잦아든다', () => { const [l, r] = hall(1); assert.notDeepEqual(l, r); const e = (b, i, j) => b.slice(i, j).reduce((a, x) => a + x * x, 0); assert.ok(e(l, 0, SR / 4) > 50 * e(l, SR * 0.75, SR)); });
test('자리마다 부르는 곡이 모두 폴더에 있다', () => { const src = fs.readFileSync('src/audio.js', 'utf8'), have = [...src.match(/HAVE = new Set\(\[(.*?)\]/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]); assert.equal(have.length, 13); for (const k of have) assert.ok(fs.existsSync(`public/music/${k}.mp3`), k); });
