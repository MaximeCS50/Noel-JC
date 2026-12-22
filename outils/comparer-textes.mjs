// Compare les textes de la V1 (relevé privé ../suivi/textes-v1.json) avec src/textes.js, puis cherche les textes jamais montrés.
import fs from 'fs'; import { T } from '../src/textes.js'; const R = new URL('..', import.meta.url).pathname;
const plat = (s) => s.replace(/<[^>]+>/g, ' ').replace(/[’]/g, "'").replace(/\$\{[^}]*\}/g, '#').replace(/\d+/g, '#').replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const feuilles = []; (function f(o, c) { if (typeof o === 'string') feuilles.push([c, o]); else if (typeof o === 'function') feuilles.push([c, o(1, 1, 1)], [c, o(2, 2, 2)]); else for (const k in o) f(o[k], c ? c + '.' + k : k); })(T, '');
const tout = '\n' + feuilles.map((x) => plat(x[1])).join('\n') + '\n', V = JSON.parse(fs.readFileSync(R + '../suivi/textes-v1.json')); const code = /px |^\(prefers|^aide visible|DOMContent|^calc|^"|brightness|saturate|^NFD$|^é$|^è$|15 .*15 |viewBox|style=|<canvas|^adulte |^passage |^hiver |^bocage |^mains15|x#x#|opacity/;
let vus = 0; const perdus = []; for (const [f, L] of Object.entries(V)) for (const [l, s] of L) { if (code.test(s)) continue; const q = plat(s); if (!q) continue; if (tout.includes(q)) vus++; else perdus.push(`${f}:${l}  ${q}`); }
console.log(`${vus} textes de la V1 retrouvés mot pour mot, ${perdus.length} à regarder :\n` + perdus.join('\n'));
const src = fs.readdirSync(R + 'src', { recursive: true }).filter((f) => f.endsWith('.js') && f !== 'textes.js').map((f) => fs.readFileSync(R + 'src/' + f, 'utf8')).join('\n'); const morts = new Set(); for (const [c] of feuilles) { const m = c.split('.').filter((k) => !/^\d+$/.test(k)); const d = m.at(-1); if (m.length > 1 && !new RegExp(`\\.${d}\\b`).test(src)) morts.add(m.join('.')); }
console.log('Clés jamais utilisées dans les scènes : ' + ([...morts].join(', ') || 'aucune'));
