// node tools/shot.mjs <url> <steps.mjs|-> <outprefix> [WxH]
import { chromium } from 'playwright-core'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [url, steps, out, size = '960x540'] = process.argv.slice(2); const [width, height] = size.split('x').map(Number);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'] });
const page = await b.newPage({ viewport: { width, height } });
page.on('console', (m) => { const t = m.text(); if (!/ReadPixels|KHR_parallel/.test(t)) console.log(`[${m.type()}]`, t.slice(0, 600)); });
page.on('pageerror', (e) => { console.log('[pageerror]', e.message, (e.stack ?? '').slice(0, 500)); if (!process.env.KEEP) setTimeout(() => process.exit(1), 300); });
await page.goto(url); await page.waitForFunction(() => window.__ready, null, { timeout: 50000 });
const shot = (n) => page.screenshot({ path: `${out}-${n}.jpg`, type: 'jpeg', quality: 85, timeout: 60000 });
if (steps && steps !== '-') await (await import(pathToFileURL(path.resolve(steps)))).default({ page, shot, ev: (f, a) => page.evaluate(f, a) }); else await shot('0');
await b.close();
