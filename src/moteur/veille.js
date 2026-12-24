// L'écran reste allumé pendant la partie : à la fin on ne touche rien pendant 50 s, et beaucoup de téléphones s'éteignent au bout de 30 s.
// Demandé à chaque toucher (l'iPhone l'exige) et au retour dans la page ; rendu après 10 minutes sans toucher, pour un téléphone oublié sur la table.
const LONG = 600000; let verrou = null, attente = false, minuterie = 0;
const allume = async () => {
  if (attente || document.hidden || (verrou && !verrou.released) || !navigator.wakeLock) return; attente = true;
  try { verrou = await navigator.wakeLock.request('screen'); } catch { /* refusé ou téléphone trop ancien : le jeu continue comme avant */ }
  attente = false;
};
const touche = () => { clearTimeout(minuterie); minuterie = setTimeout(() => verrou?.release().catch(() => {}), LONG); allume(); };
for (const e of ['pointerup', 'touchend', 'click']) addEventListener(e, touche, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) touche(); });
