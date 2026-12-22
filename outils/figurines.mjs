// Découpe les planches validées de la V1 et fabrique le relief (normales + profondeur) de chaque figurine.
import sharp from 'sharp'; import os from 'os'; import fs from 'fs';
const V = os.homedir() + '/Desktop/Jeu Noel/publication/', M = 'illustrations/mobile/', S = new URL('../essais/img/', import.meta.url).pathname;
// nom : [fichier, colonnes, lignes, case]
export const FIG = {
  jc: [M + 'adulte.webp', 3, 2, 0], jcmarche: [M + 'adulte.webp', 3, 2, 2], jcdos: [M + 'adulte.webp', 3, 2, 3],
  jcjeune: ['auvergne/court.png', 4, 1, 0], jcblanc: ['auvergne/blanc.webp', 4, 1, 0], jcblancmarche: ['auvergne/blanc.webp', 4, 1, 1], pilote: ['auvergne/pilote.webp', 2, 1, 1], moto: ['auvergne/argent.webp', 2, 1, 0],
  nenette: [M + 'nenetteadulte.webp', 4, 2, 0], nenettesalut: [M + 'nenetteadulte.webp', 4, 2, 1], nenettejeune: ['auvergne/nenette-jeune.png', 4, 1, 1],
  maxime: [M + 'famille.webp', 4, 2, 0], maxime2: [M + 'famille.webp', 4, 2, 1], lila: [M + 'famille.webp', 4, 2, 4], lila2: [M + 'lila15.webp', 4, 2, 1],
  rocky: [M + 'chien.webp', 3, 3, 1], rockydebout: [M + 'chien.webp', 3, 3, 0], rockypatte: [M + 'chien.webp', 3, 3, 8],
  maison: ['auvergne/domaine.webp', 2, 2, 0], arbre: ['auvergne/domaine.webp', 2, 2, 1], vache: ['auvergne/domaine.webp', 2, 2, 2], foin: ['auvergne/domaine.webp', 2, 2, 3],
  oie: ['auvergne/bagages.webp', 2, 2, 0], pommes: ['auvergne/bagages.webp', 2, 2, 1], rochers: ['auvergne/haies.webp', 2, 2, 0], muriers: ['auvergne/haies.webp', 2, 2, 1], fleurs: ['auvergne/haies.webp', 2, 2, 2], peupliers: ['auvergne/haies.webp', 2, 2, 3],
  chene: ['auvergne/bocage.png', 2, 2, 0], cypres: ['auvergne/bocage.png', 2, 2, 1], ferme: ['auvergne/bocage.png', 2, 2, 2], muret: ['auvergne/bocage.png', 2, 2, 3],
  frite: [M + 'service15.webp', 3, 3, 0], verre: [M + 'service15.webp', 3, 3, 3], carafe: [M + 'service15.webp', 3, 3, 4],
};
export async function decoupe(nom) {
  const [f, c, l, n] = FIG[nom]; const m = await sharp(V + f).metadata(); const w = Math.floor(m.width / c), h = Math.floor(m.height / l);
  const { data } = await sharp(V + f).ensureAlpha().extract({ left: (n % c) * w, top: Math.floor(n / c) * h, width: w, height: h }).raw().toBuffer({ resolveWithObject: true });
  // on ne garde que la plus grande tache d'un seul tenant
  const id = new Int32Array(w * h), pile = []; let best = 0, bn = 0, k = 0;
  for (let i = 0; i < w * h; i++) if (!id[i] && data[i * 4 + 3] > 40) { k++; let t = 0; pile.push(i); id[i] = k; while (pile.length) { const j = pile.pop(); t++; const x = j % w, y = (j / w) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b; if (u >= 0 && v >= 0 && u < w && v < h) { const q = v * w + u; if (!id[q] && data[q * 4 + 3] > 40) { id[q] = k; pile.push(q); } } } } if (t > bn) { bn = t; best = k; } }
  let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let i = 0; i < w * h; i++) if (id[i] === best) { const x = i % w, y = (i / w) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const p = 6, W = x1 - x0 + 1 + 2 * p, H = y1 - y0 + 1 + 2 * p, o = Buffer.alloc(W * H * 4);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * w + x; let pres = id[i] === best; if (!pres && data[i * 4 + 3]) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) if (id[(y + b) * w + x + a] === best) pres = true; if (!pres) continue; const j = ((y - y0 + p) * W + x - x0 + p) * 4; data.copy(o, j, i * 4, i * 4 + 4); }
  return { o, W, H };
}
// étale les couleurs sous le bord transparent pour éviter tout liseré
export function saigner(o, W, H, n = 6) { const a = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) a[i] = o[i * 4 + 3] > 200 ? 1 : 0; for (let t = 0; t < n; t++) { const b = a.slice(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (a[i]) continue; let r = 0, g = 0, l = 0, c = 0; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const X = x + u, Y = y + v; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const j = Y * W + X; if (a[j]) { r += o[j * 4]; g += o[j * 4 + 1]; l += o[j * 4 + 2]; c++; } } if (c) { o[i * 4] = r / c; o[i * 4 + 1] = g / c; o[i * 4 + 2] = l / c; b[i] = 1; } } a.set(b); } }
export function relief(o, W, H) {
  const q = 3, w = Math.ceil(W / q), h = Math.ceil(H / q); let d = new Float32Array(w * h); const m = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) m[y * w + x] = o[(Math.min(H - 1, y * q + 1) * W + Math.min(W - 1, x * q + 1)) * 4 + 3] > 128 ? 1 : 0;
  for (let t = 0; t < 320; t++) for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (m[i]) d[i] += 1.75 * ((d[i - 1] + d[i + 1] + d[i - w] + d[i + w] + 1) / 4 - d[i]); }
  let mx = 0; for (let i = 0; i < d.length; i++) { d[i] = Math.sqrt(Math.max(0, d[i]) * 2); mx = Math.max(mx, d[i]); }
  const D = new Float32Array(W * H), L = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = Math.min(w - 1.001, Math.max(0, (x - 1) / q)), v = Math.min(h - 1.001, Math.max(0, (y - 1) / q)), a = u | 0, b = v | 0, s = u - a, t = v - b, i = b * w + a; D[y * W + x] = q * ((d[i] * (1 - s) + d[i + 1] * s) * (1 - t) + (d[i + w] * (1 - s) + d[i + w + 1] * s) * t); const j = (y * W + x) * 4; L[y * W + x] = (o[j] * 0.3 + o[j + 1] * 0.59 + o[j + 2] * 0.11) / 255; }
  const flou = (A, r) => { const B = new Float32Array(W * H), C = new Float32Array(W * H); for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x < W + r; x++) { s += A[y * W + Math.min(W - 1, Math.max(0, x + r))] - (x - r - 1 >= -r ? A[y * W + Math.min(W - 1, Math.max(0, x - r - 1))] : 0); if (x >= 0 && x < W) B[y * W + x] = s / (2 * r + 1); } } for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y < H + r; y++) { s += B[Math.min(H - 1, Math.max(0, y + r)) * W + x] - (y - r - 1 >= -r ? B[Math.min(H - 1, Math.max(0, y - r - 1)) * W + x] : 0); if (y >= 0 && y < H) C[y * W + x] = s / (2 * r + 1); } } return C; };
  const D2 = flou(flou(D, 3), 3), l1 = flou(L, 1), l2 = flou(L, 9), F = new Float32Array(W * H); for (let i = 0; i < F.length; i++) F[i] = D2[i] + 7 * (l1[i] - l2[i]);
  const r = Buffer.alloc(W * H * 3), pm = mx * q;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, gx = (F[y * W + Math.min(W - 1, x + 1)] - F[y * W + Math.max(0, x - 1)]) / 2, gy = (F[Math.min(H - 1, y + 1) * W + x] - F[Math.max(0, y - 1) * W + x]) / 2, n = 1 / Math.hypot(gx, gy, 1); r[i * 3] = 127.5 - 127.5 * gx * n; r[i * 3 + 1] = 127.5 + 127.5 * gy * n; r[i * 3 + 2] = 255 * Math.min(1, D2[i] / pm); }
  return { r, pm };
}
if (import.meta.url === 'file://' + process.argv[1]) {
  const mes = {};
  await Promise.all((process.argv.length > 2 ? process.argv.slice(2) : Object.keys(FIG)).map(async (n) => { const { o, W, H } = await decoupe(n); saigner(o, W, H); const { r, pm } = relief(o, W, H); mes[n] = [W, H, +(pm / H).toFixed(3)]; await sharp(o, { raw: { width: W, height: H, channels: 4 } }).png().toFile(S + n + '.png'); await sharp(r, { raw: { width: W, height: H, channels: 3 } }).png().toFile(S + n + '-r.png'); }));
  fs.writeFileSync(S + 'mesures.json', JSON.stringify(mes)); console.log(mes);
}
