import fs from 'node:fs';
export default async ({ page }) => { fs.mkdirSync('public/m', { recursive: true }); const names = await page.evaluate(() => Object.keys(__out)); let t = 0;
  for (const n of names) { const b = await page.evaluate((n) => { let s = ''; const u = __out[n]; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); }, n); const f = Buffer.from(b, 'base64'); t += f.length; fs.writeFileSync(`public/m/${n}.bin`, f); } console.log(names.length, '개', (t / 1e6).toFixed(1), 'MB'); };
