import { bake } from './sfx.js';
onmessage = (e) => { for (const [k, i] of e.data) { const b = bake(k, i); postMessage({ k, i, b }, [b.buffer]); } postMessage({ end: 1 }); };
