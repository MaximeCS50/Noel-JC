// Prend une ou plusieurs captures : node outils/photo.mjs "url" sortie.png [largeur hauteur echelle]  (répéter par groupes séparés par --)
import { chromium } from 'playwright';
const g = []; let c = []; for (const a of process.argv.slice(2)) { if (a === '--') { g.push(c); c = []; } else c.push(a); } g.push(c);
const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-unsafe-swiftshader', '--mute-audio'] });
await Promise.all(g.map(async ([u, s, w = 1200, h = 900, e = 1]) => { const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +e }); p.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && console.log(m.text().slice(0, 600))); p.on('pageerror', (x) => console.log('ERREUR', x.message)); await p.goto(u.startsWith('http') ? u : 'http://localhost:5180/essais/' + u); await p.waitForFunction(() => document.title === 'pret', null, { timeout: 50000 }).catch(() => console.log('jamais prêt', u)); await p.waitForTimeout(150); await p.screenshot({ path: s }); }));
await b.close();
