// Feedback táctil centralizado. También registra el fallo en las estadísticas (#12).
import { statsRecord } from "./stats.js";

export function buzz(ms = 100) {
  statsRecord(false);
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(ms);
  } catch (e) { /* sin acceso a storage: se ignora */ }
}
