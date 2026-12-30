// Feedback táctil centralizado. Registra el fallo en las estadísticas (#12)
// y avisa a la sesión para el límite de 3 fallos por nivel (#50).
import { statsRecord } from "./stats.js";

export const MAX_FAILS = 3;
export const FAIL_MESSAGE = "Han habido 3 fallos";

let failListener = null;

// Contador puro para que la sesión y los tests compartan la misma regla.
export function nextFailCount(current) {
  return Math.min(MAX_FAILS, current + 1);
}

export function remainingHearts(fails) {
  return Math.max(0, MAX_FAILS - fails);
}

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
