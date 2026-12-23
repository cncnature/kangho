import test from 'node:test'; import assert from 'node:assert/strict';
import { Game, World } from '../src/sim/world.js';
test('처음 시작하면 10만 냥이 있다', () => assert.equal(new Game(1).hero.gold, 100000));
test('예전 저장에는 10만 냥을 한 번만 더해 준다', () => { const g = new Game(1); g.hero.gold = 777; const old = JSON.parse(g.save()); delete old.seed; const a = Game.load(JSON.stringify(old)); assert.equal(a.hero.gold, 100777); assert.equal(Game.load(a.save()).hero.gold, 100777); });
test('쓰러져도 엽전은 많아야 500냥만 잃는다', () => { const g = new Game(1), w = new World(g, 'camp'); w.revive(); assert.equal(g.hero.gold, 99500); g.hero.gold = 100; w.revive(); assert.equal(g.hero.gold, 90); });
