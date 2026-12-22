// Où JC en est resté. Clé propre à la V2 : la V1 n'est jamais touchée.
const CLE = 'pas-de-jc-v2'; export const partie = { encours: 0, muet: false, checks: 0, rythme: 0 };
try { Object.assign(partie, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch { /* navigation privée */ }
export const garde = (o = {}) => { Object.assign(partie, o); try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch { /* tant pis */ } };
