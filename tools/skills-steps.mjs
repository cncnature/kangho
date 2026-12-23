// 무공마다 한 장씩 찍는다: PART=0|1|2 로 나눠 돌린다
const L = ['palm', 'whirl', 'rain', 'flame', 'frost', 'bolt', 'miasma', 'qi', 'storm', 'shades', 'meteor'];
const T = { palm: 0.36, whirl: 0.8, rain: 0.75, flame: 0.55, frost: 0.8, bolt: 0.28, miasma: 1.5, qi: 0.35, storm: 1.4, shades: 0.6, meteor: 1.0 };
export default async ({ shot, ev }) => {
  const part = +process.env.PART;
  await ev(() => { const h = w.g.hero; h.lv = 12; h.calc = () => {}; h.maxHp = h.hp = 1e9; h.maxMp = 1e4; window.more = (n) => { for (let i = 0; i < n; i++) { const a = i * 2.4, d = 2.5 + i * 0.17; w.spawn(w.kind(), w.P.x + Math.sin(a) * d, w.P.z + Math.cos(a) * d - 5, { aggro: true }); } }; more(46); run(0.8); });
  for (const [i, id] of L.entries()) {
    if (i % 3 !== part) continue;
    await ev(([id, t]) => { w.g.hero.skills[id] = 3; w.g.hero.mp = 1e4; w.P.cd = {}; w.P.whirl = 0; w.P.st = 'idle'; w.cast(id); run(t); }, [id, T[id]]); await shot(id);
    await ev(() => { run(1); more(20); });
  }
  if (part === 2) { await ev(() => { w.g.bowl.slots = ['fire', 'blade', 'yin']; w.P.st = 'idle'; w.P.whirl = 0; w.pour(); run(1); }); await shot('pour'); }
  if (part === 1) { await ev(() => { w.P.whirl = 0; w.P.st = 'idle'; w.P.gauge = 100; w.burst(); run(1.3); }); await shot('burst'); await ev(() => run(2)); await shot('burst2'); }
  console.log(await ev(() => info().join()));
};
