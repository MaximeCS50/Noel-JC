// Contrôle anti-photos, à lancer avant chaque mise en ligne. Au moindre doute, il bloque.
// Une image passe seulement si elle a été fabriquée par outils/images.mjs à partir d'une image de la V1 listée dans images-validees.txt.
// Il examine les fichiers suivis par Git, tout l'historique de toutes les branches et le dossier compilé dist/.
import { execFileSync } from 'node:child_process'; import { createHash } from 'node:crypto'; import { existsSync, lstatSync, readdirSync, readFileSync } from 'node:fs'; import { join, relative } from 'node:path'; import { homedir } from 'node:os';
const RACINE = new URL('..', import.meta.url).pathname.replace(/\/$/, ''), V1 = join(homedir(), 'Desktop/Jeu Noel'), sha = (b) => createHash('sha256').update(b).digest('hex'), lis = (p) => readFileSync(p, 'utf8');
const TEXTE = /\.(js|mjs|css|html|json|md|txt|webmanifest)$|(^|\/)(\.gitignore|\.nojekyll)$/, problemes = new Set(), refuse = (ou, quoi) => problemes.add(`${ou} : ${quoi}`);
const parcours = (d) => (existsSync(d) ? readdirSync(d).flatMap((n) => { const p = join(d, n), s = lstatSync(p); return s.isDirectory() ? parcours(p) : [p]; }) : []);
const git = (...a) => execFileSync('git', ['-C', RACINE, ...a], { maxBuffer: 1 << 30, stdio: ['ignore', 'pipe', 'pipe'] });
// Ce qui est permis
const liste = lis(join(V1, 'images-validees.txt')), validees = new Set(liste.match(/[0-9a-f]{64}/g)); for (const h of lis(join(RACINE, 'outils/images-validees.txt')).match(/[0-9a-f]{64}/g)) if (!validees.has(h)) refuse('outils/images-validees.txt', 'une empreinte ne vient pas de la liste de la V1');
const photos = new Set(parcours(join(V1, 'prive')).filter((p) => !p.endsWith('.DS_Store') && lstatSync(p).size > 0).map((p) => sha(readFileSync(p)))); for (const h of validees) if (photos.has(h)) refuse('images-validees.txt', 'une photo privée est dans la liste');
const images = new Set(), registre = (t, ou) => { for (const [n, o] of Object.entries(JSON.parse(t))) if (validees.has(o.source)) images.add(o.sha256); else refuse(ou, `${n} ne vient pas d'une image validée`); };
const voix = new Set(parcours(join(V1, 'publication/illustrations/voix')).filter((p) => p.endsWith('.mp3')).map((p) => sha(readFileSync(p)))), polices = new Set(parcours(join(RACINE, 'node_modules')).filter((p) => p.endsWith('.woff2')).map((p) => sha(readFileSync(p))));
const plat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), fm = join(RACINE, '../suivi/mots-interdits.txt'), mots = existsSync(fm) ? lis(fm).split('\n').map((l) => plat(l.trim())).filter((l) => l && !l.startsWith('#')) : []; if (!mots.length) refuse('suivi/mots-interdits.txt', 'liste vide ou absente');
function examine(ou, nom, b) { const h = sha(b); if (/\.mp3$/.test(nom)) return voix.has(h) || refuse(ou, 'son inconnu'); if (photos.has(h)) return refuse(ou, 'copie d’un fichier de prive/'); // les voix : seulement celles déjà en ligne avec la V1
  if (/\.webp$/.test(nom)) return images.has(h) || refuse(ou, 'image inconnue');  if (/\.woff2$/.test(nom)) return polices.has(h) || refuse(ou, 'police inconnue');
  if (!TEXTE.test(nom)) return refuse(ou, 'type de fichier non autorisé'); if (b.includes(0)) return refuse(ou, 'contenu binaire caché'); const s = b.toString('utf8'); if (/data:(image\/(?!svg)|video|application)[^,]{0,60};base64,/.test(s)) refuse(ou, 'image intégrée dans le code'); if (/[A-Za-z0-9+/]{3000,}/.test(s)) refuse(ou, 'très long bloc codé');
  const p = plat(s); mots.forEach((m, i) => { if (p.includes(m)) refuse(ou, `contient le mot interdit n° ${i + 1}`); }); }
let suivis = 0, objets = 0, compiles = 0;
try {
  const passe = git('rev-list', '--objects', '--all').toString().split('\n').map((l) => { const i = l.indexOf(' '); return i < 0 || i === l.length - 1 ? null : [l.slice(0, i), l.slice(i + 1)]; }).filter(Boolean), sortie = passe.length ? execFileSync('git', ['-C', RACINE, 'cat-file', '--batch'], { input: passe.map((x) => x[0]).join('\n') + '\n', maxBuffer: 1 << 30 }) : Buffer.alloc(0), lus = []; let i = 0;
  for (const [id, nom] of passe) { const fin = sortie.indexOf(10, i), [h, type, t] = sortie.subarray(i, fin).toString().split(' '); if (h !== id || !/^\d+$/.test(t ?? '')) throw new Error('objet illisible'); lus.push([type, nom, id, sortie.subarray(fin + 1, fin + 1 + +t)]); i = fin + 2 + +t; } if (i !== sortie.length) throw new Error('lecture incomplète');
  registre(lis(join(RACINE, 'outils/images-autorisees.json')), 'registre'); for (const [t, nom, id, b] of lus) if (t === 'blob' && nom === 'outils/images-autorisees.json') registre(b.toString(), `registre (${id.slice(0, 7)})`);
  for (const [t, nom, id, b] of lus) if (t === 'blob') { objets++; examine(`historique, ${nom} (${id.slice(0, 7)})`, nom, b); }
  for (const l of git('ls-files', '-s', '-z').toString().split('\0').filter(Boolean)) { const [infos, nom] = l.split('\t'); suivis++; if (/^1[26]0000/.test(infos)) refuse(nom, 'lien interdit'); else if (existsSync(join(RACINE, nom))) examine(nom, nom, readFileSync(join(RACINE, nom))); }
  for (const e of new Set(git('log', '--all', '--format=%ae%n%ce').toString().split('\n').filter(Boolean))) if (!/@users\.noreply\.github\.com$|^noreply@github\.com$/.test(e)) refuse('historique', 'une adresse e-mail personnelle signe un commit');
  const mess = plat(git('log', '--all', '--format=%an%n%B').toString()); mots.forEach((m, k) => mess.includes(m) && refuse('messages de commit', `mot interdit n° ${k + 1}`));
} catch (e) { refuse('Git', `contrôle impossible (${String(e.message).split('\n')[0]})`); }
const D = join(RACINE, 'dist'); if (!existsSync(D)) refuse('dist/', 'absent : lance d’abord « npm run build »'); for (const p of parcours(D)) { compiles++; examine(relative(RACINE, p), p, readFileSync(p)); }
console.log(`Examinés : ${suivis} fichiers suivis, ${objets} objets de l’historique, ${compiles} fichiers compilés. ${images.size} images permises, ${photos.size} photos privées comparées, ${mots.length} mots interdits.`);
if (problemes.size) { console.error(`\n⛔ PUBLICATION BLOQUÉE (${problemes.size})\n- ${[...problemes].slice(0, 30).join('\n- ')}`); process.exit(1); } console.log('✅ Aucune photo trouvée, publication possible.');
