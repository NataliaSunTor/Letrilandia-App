// Feedback táctil centralizado. Registra el fallo en las estadísticas (#12)
// y avisa a la sesión para el límite de 3 fallos por nivel (#50).
import { statsRecord } from "./stats.js";

let failListener = null;

// La sesión registra aquí su contador de fallos (null = nadie escuchando)
export function setFailListener(fn) {
  failListener = fn;
}

export function buzz(ms = 100) {
  statsRecord(false);
  if (failListener) failListener();
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(ms);
  } catch (e) { /* sin vibración: se ignora */ }
}
