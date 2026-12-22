// Lit (sans rien modifier) les scripts chargés par la V1 et sort tous ses textes, dans l'ordre du code.
import { parseAst } from 'rolldown/parseAst';
import { readFileSync, writeFileSync } from 'node:fs';
const V1 = process.env.HOME + '/Desktop/Jeu Noel/publication/';
const html = readFileSync(V1 + 'index.html', 'utf8');
const scripts = [...html.matchAll(/<script src="([^"?]+)/g)].map((m) => m[1]);
const texteHumain = (s) => /[A-Za-zÀ-ÿ]/.test(s) && (/[ À-ÿ!?…’]/.test(s) || /^[A-ZÀ-Ý]/.test(s)) && !/^(rgba?\(|#|M ?-?\d|hsl|url|\d+px|<\/?svg|linear|radial|bold |italic |\d{3} |translate|scale|rotate|matrix)/.test(s.trim()) && !/^[\d\s.,-]+$/.test(s) && !/(sans-serif|serif;|\.webp|\.png|\.mp3|{|position:|px |;$)/.test(s);
const sortie = {};
for (const f of scripts) {
  const code = readFileSync(V1 + f, 'utf8'); const ast = parseAst(code); const l = [];
  const ligne = (p) => code.slice(0, p).split('\n').length;
  const v = (n, cle) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) return n.forEach((x) => v(x, cle));
    if (n.type === 'Literal' && typeof n.value === 'string' && texteHumain(n.value)) l.push([ligne(n.start), n.value]);
    if (n.type === 'TemplateLiteral') { const t = n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? '${' + code.slice(n.expressions[i].start, n.expressions[i].end) + '}' : '')).join(''); if (/[A-Za-zÀ-ÿ]{2}/.test(t.replace(/\$\{[^}]*\}/g, '')) && !/(rgba?\(|\dpx|\.webp|\.mp3|hsl)/.test(t)) l.push([ligne(n.start), t]); }
    for (const k in n) if (k !== 'type' && k !== 'start' && k !== 'end') v(n[k], k);
  };
  v(ast.body); sortie[f] = l;
}
writeFileSync(process.argv[2] || '../suivi/textes-v1.json', JSON.stringify(sortie, null, 1));
for (const f in sortie) { console.log('=== ' + f); for (const [n, t] of sortie[f]) console.log(n + ' | ' + t.replace(/\n/g, '⏎').slice(0, 220)); }
