// 2부부터 5부까지의 이야기 묶음
import { A } from './a.js'; import { B } from './b.js'; import { C } from './c.js'; import { D } from './d.js'; import { NEW } from './new.js';
export const MORE = { ...A, ...B, ...C, ...D, ...NEW };
