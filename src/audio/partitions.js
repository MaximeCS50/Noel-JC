// Le thème de JC (composé pour ce jeu, 16 mesures à trois temps) et ses habits selon les époques.
// THEME[mesure] = [[temps, note (0 = do central), durée], …]
export const THEME = [[[0, 16, 2], [2, 19, 1]], [[0, 14, 2], [2, 12, 1]], [[0, 9, 1], [1, 12, 1], [2, 16, 1]], [[0, 14, 3]], [[0, 17, 2], [2, 16, 1]], [[0, 14, 1], [1, 16, 1], [2, 12, 1]], [[0, 9, 1], [1, 14, 1], [2, 12, 1]], [[0, 11, 2], [2, 7, 1]], [[0, 16, 2], [2, 19, 1]], [[0, 21, 2], [2, 19, 1]], [[0, 17, 1], [1, 16, 1], [2, 14, 1]], [[0, 16, 3]], [[0, 17, 1], [1, 19, 1], [2, 21, 1]], [[0, 19, 2], [2, 16, 1]], [[0, 14, 1], [1, 16, 1], [2, 11, 1]], [[0, 12, 3]]];
export const ACC = [[0, ''], [7, ''], [9, 'm'], [7, ''], [5, ''], [0, ''], [2, 'm'], [7, '7'], [0, ''], [9, 'm'], [2, 'm'], [0, ''], [5, ''], [0, ''], [7, '7'], [0, '']];
// lead : [instrument, octave, volume] ; accomp : [instrument, motif par croches, octave, volume] (R basse, Q quinte grave, A accord, N accord tenu, 0-5 arpège)
export const STYLES = {
  carte: { bpm: 84, lead: ['boite', 0, 0.7], accomp: [['boite', '0.1.2.', 0, 0.3], ['cordes', 'N.....', 0, 0.4]], vol: 1.9 },
  auvergne: { bpm: 118, lead: ['sifflet', 0, 0.55], lead2: ['accordeon', 0, 0.5], alterne: 1, accomp: [['pizz', '0.2.1.', 0, 0.5], ['basse', 'R.....', -1, 0.5], ['pizz', '..A.A.', 1, 0.16]], tamb: [['g', '..x.x.', 0.6]] },
  route: { bpm: 164, mesure: 4, lead: ['orgue', 0, 0.6], lead2: ['accordeon', 0, 0.55], alterne: 1, accomp: [['basse', 'R.R.Q.Q.', -1, 0.6], ['pizz', '.A.A.A.A', 0, 0.3]], tamb: [['k', 'X...X...', 0.7], ['s', '..X...X.', 0.6], ['h', 'x.x.x.x.', 0.6]], vol: 0.7 },
  metro: { bpm: 126, mesure: 4, lead: ['pizz', 1, 0.5], accomp: [['basse', 'R..R..Q.', -1, 0.45], ['pizz', '01210121', 0, 0.28]], tamb: [['b', 'x.x.X.x.', 0.7]], vol: 0.75 },
  rencontre: { bpm: 112, lead: ['accordeon', 0, 0.62], accomp: [['basse', 'R.....', -1, 0.5], ['pizz', '..A.A.', 0, 0.28], ['cordes', 'N.....', 0, 0.35]], tamb: [['b', '..x.x.', 0.6]] },
  berceuse: { bpm: 92, lead: ['boite', 0, 0.75], accomp: [['pizz', '0.1.2.', 0, 0.35], ['cordes', 'N.....', 0, 0.35]], vol: 1.8 },
  malice: { bpm: 138, mesure: 4, lead: ['pizz', 0, 0.6], lead2: ['clarinette', 0, 0.55], alterne: 1, accomp: [['basse', 'R...Q...', -1, 0.5], ['pizz', '..A...A.', 0, 0.28]], tamb: [['g', '..x...x.', 0.7]] },
  cabine: { bpm: 104, mesure: 4, lead: ['orgue', 0, 0.5], lead2: ['clarinette', 0, 0.5], alterne: 1, entree: 4, accomp: [['basse', 'R..R.RQ.', -1, 0.65], ['pizz', '..A..A..', 1, 0.2]], tamb: [['k', 'X..x.x..', 0.7], ['s', '..X...X.', 0.5], ['h', 'xxxxxxxx', 0.4]], vol: 0.8 },
  bistrot: { bpm: 132, lead: ['accordeon', 0, 0.68], tierce: 1, accomp: [['basse', 'R.....', -1, 0.6], ['pizz', '..A.A.', 0, 0.34]], tamb: [['b', '..X.X.', 0.7]] },
  fanfare: { bpm: 116, mesure: 4, lead: ['cuivre', 0, 0.62], tierce: 1, accomp: [['basse', 'R.Q.R.Q.', -1, 0.65], ['cuivre', '.A.A.A.A', 0, 0.12]], tamb: [['k', 'X...X...', 0.8], ['s', '..X.xxX.', 0.55], ['t', 'X...X...', 0.4]], vol: 0.75 },
  fuite: { bpm: 176, mesure: 4, mineur: 1, lead: ['clarinette', 0, 0.55], accomp: [['basse', 'RRQQRRQQ', -1, 0.55], ['pizz', '.A.A.A.A', 0, 0.3]], tamb: [['k', 'X.X.X.X.', 0.6], ['h', 'xxxxxxxx', 0.6], ['s', '..X...X.', 0.5]], vol: 0.62 },
  manouche: { bpm: 176, mesure: 4, swing: 1, lead: ['clarinette', 0, 0.55], lead2: ['pizz', 1, 0.7], alterne: 1, accomp: [['pizz', 'A.A.A.A.', 0, 0.34], ['basse', 'R...Q...', -1, 0.6]], tamb: [['b', '..x...x.', 0.7]], vol: 0.9 },
  seine: { bpm: 80, lead: ['piano', 0, 0.75], accomp: [['cordes', 'N.....', 0, 0.5], ['piano', '0.1.2.', 0, 0.3]], vol: 1.8 },
  paris: { bpm: 144, lead: ['accordeon', 0, 0.6], lead2: ['sifflet', 0, 0.5], alterne: 1, accomp: [['basse', 'R.....', -1, 0.55], ['pizz', '..A.A.', 0, 0.32]], tamb: [['g', '..x.x.', 0.7]] },
  rocky: { bpm: 168, mesure: 4, lead: ['clarinette', 0, 0.5], lead2: ['sifflet', 0, 0.5], alterne: 1, accomp: [['basse', 'R...Q...', -1, 0.6], ['pizz', '..A...A.', 0, 0.36]], tamb: [['k', 'X...X...', 0.4], ['b', '..x...x.', 0.8]] },
  parc: { bpm: 128, lead: ['sifflet', 0, 0.5], lead2: ['pizz', 1, 0.7], alterne: 1, accomp: [['pizz', '0.1.2.', 0, 0.42], ['basse', 'R.....', -1, 0.45], ['cordes', 'N.....', 0, 0.25]], tamb: [['g', '..x.x.', 0.6]] },
  sieste: { bpm: 66, lead: ['boite', 0, 0.55], accomp: [['cordes', 'N.....', 0, 0.45]], vol: 1.7 },
  neige: { bpm: 88, lead: ['boite', 0, 0.6], lead2: ['cordes', 0, 1.2], alterne: 1, accomp: [['cordes', 'N.....', 0, 0.5], ['boite', '0...2.', 0, 0.25]], tamb: [['g', 'x...x.', 0.5]], vol: 1.9 },
  salon: { bpm: 94, lead: ['piano', 0, 0.75], lead2: ['cordes', 0, 1.3], alterne: 1, accomp: [['piano', '0.1.2.', 0, 0.35], ['cordes', 'N.....', 0, 0.4]], tamb: [['g', '..x.x.', 0.35]], vol: 1.8 },
  triomphe: { bpm: 120, mesure: 4, lead: ['cuivre', 0, 0.7], tierce: 1, accomp: [['basse', 'R.Q.R.Q.', -1, 0.6], ['cordes', 'N.......', 1, 0.6], ['boite', '01230123', 0, 0.35], ['pizz', '.A.A.A.A', 0, 0.2]], tamb: [['k', 'X...X...', 0.8], ['s', '..X...X.', 0.6], ['g', 'xxxxxxxx', 0.7]] },
  minuit: { bpm: 62, lead: ['piano', 0, 0.65], accomp: [['cordes', 'N.....', 0, 0.35]], vol: 1.75 },
};
