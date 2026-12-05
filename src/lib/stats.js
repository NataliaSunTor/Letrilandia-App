// Estadísticas para adultos (issue #12): fallos y aciertos por bloque y tipo de ejercicio.
// Se registran de forma centralizada: Session marca el ejercicio actual con statsBegin()
// y los componentes notifican fallo con buzz() (que llama a statsRecord(false));
// al acertar, Session llama a statsRecord(true).
const key = (pid) => `letrilandia-v2-stats:${pid || "default"}`;

let activeProfile = "default";
let current = null; // { blockId, type }

export function setStatsProfile(pid) {
  activeProfile = pid || "default";
}

export function statsBegin(blockId, type) {
  current = { blockId, type };
}

export function statsRecord(ok) {
  if (!current) return;
  try {
    const raw = localStorage.getItem(key(activeProfile));
    const all = raw ? JSON.parse(raw) : {};
    const b = all[current.blockId] || {};
    const t = b[current.type] || { ok: 0, fail: 0 };
    if (ok) t.ok += 1;
    else t.fail += 1;
    b[current.type] = t;
    all[current.blockId] = b;
    localStorage.setItem(key(activeProfile), JSON.stringify(all));
  } catch (e) { /* sin acceso a storage: se ignora */ }
}

export function getStats(pid) {
  try {
    const raw = localStorage.getItem(key(pid || activeProfile));
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

export function resetStats(pid) {
  try {
    localStorage.removeItem(key(pid || activeProfile));
  } catch (e) { /* sin acceso a storage: se ignora */ }
}
