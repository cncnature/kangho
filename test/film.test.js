import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { FILM, filmFor, introOk } from '../src/ui/film.js';
test('넓은 화면은 가로, 세로로 든 화면은 세로 영상이고 핸드폰과 데이터 절약은 작은 파일을 튼다', () => {
  const f = (o) => filmFor(o)[0]; assert.equal(f({ side: 1080, w: 1920, h: 1080 }), FILM.wide[0]); assert.equal(f({ touch: true, side: 820, w: 820, h: 1180 }), FILM.tall[0]);
  assert.equal(f({ touch: true, side: 390, w: 390, h: 844 }), FILM.tall[1]); assert.equal(f({ touch: true, side: 390, w: 844, h: 390 }), FILM.wide[1]); assert.equal(f({ side: 1080, w: 1920, h: 1080, save: true }), FILM.wide[1]); });
test('트레일러 파일이 있고 핸드폰용이 훨씬 작으며 GitHub 한도(100MB)를 넘지 않는다', () => {
  const s = (f) => fs.statSync(new URL('../public/' + f, import.meta.url)).size; for (const [big, small] of [FILM.wide, FILM.tall]) { assert.ok(s(big) < 100e6); assert.ok(s(small) < 16e6); } assert.ok(s(FILM.cover) < 200e3); });
test('처음 들어온 탭에서만 저절로 틀고, 데이터 절약과 움직임 줄이기에서는 틀지 않는다', () => { assert.equal(introOk({}), true); for (const k of ['seen', 'save', 'calm']) assert.equal(introOk({ [k]: true }), false); });
