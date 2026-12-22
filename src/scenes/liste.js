// L'ordre du jeu. Chaque scène se charge seule, la partie est gardée au début de chacune.
import { T } from '../textes.js';
export const SCENES = [
  { nom: 'cour', charge: () => import('./auvergne.js') },
  { nom: 'metro1', charge: () => import('./metro.js'), p: { qui: ['jeune'], a: T.metro.nenette, titre: T.metro.nen, longueur: 44 } },
  { nom: 'metro2', charge: () => import('./metro.js'), p: { qui: ['jeune', 'nj-salut'], de: T.metro.nenette, a: T.metro.montfermeil, titre: T.metro.mont, bout: 'hopital', sortie: T.metro.hopital, longueur: 42 } },
  { nom: 'metro3', charge: () => import('./metro.js'), p: { qui: ['jc'], de: T.metro.republique, a: T.metro.stmichel, sous: T.metro.vite, titre: T.metro.dirSM, soir: 1, automne: 1, longueur: 42, tiens2: 1, annonce: 'ann_stmichel', parole: [T.metro.ouf, null], sortie: T.metro.sortie } },
  { nom: 'metro4', charge: () => import('./metro.js'), p: { qui: ['jc', 'nen', 'max', 'lila'], de: T.metro.stmichel, a: T.metro.orleans, titre: T.metro.dirParis, nuit: 1, longueur: 42, tiens2: 1, annonce: 'ann_orleans', sortie: T.metro.paris } },
];
