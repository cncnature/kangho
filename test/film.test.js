import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs'; import { FILM, filmFor } from '../src/ui/film.js';
test('컴퓨터와 태블릿은 원본, 핸드폰과 데이터 절약은 작은 파일을 튼다', () => {
  assert.equal(filmFor({ touch: false, side: 1080 }), FILM.big); assert.equal(filmFor({ touch: true, side: 820 }), FILM.big);
  assert.equal(filmFor({ touch: true, side: 390 }), FILM.small); assert.equal(filmFor({ touch: false, side: 1080, save: true }), FILM.small); });
test('트레일러 파일이 있고 핸드폰용이 훨씬 작으며 GitHub 한도(100MB)를 넘지 않는다', () => {
  const s = (f) => fs.statSync(new URL('../public/' + f, import.meta.url)).size; assert.ok(s(FILM.big) < 100e6); assert.ok(s(FILM.small) < 16e6); assert.ok(s(FILM.cover) < 200e3); });
