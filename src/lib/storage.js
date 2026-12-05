// Progreso persistente en localStorage, con clave versionada y migración
const KEY_V2 = "letrilandia-v2";
const KEY_V1 = "letrilandia-gabi-v1"; // clave del prototipo original

const EMPTY = { completed: {}, stars: 0 };

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function loadProgress() {
  const v2 = read(KEY_V2);
  if (v2 && typeof v2 === "object") return { ...EMPTY, ...v2 };
  // migrar la v1 del prototipo si existe
  const v1 = read(KEY_V1);
  if (v1 && typeof v1 === "object") {
    const migrated = { ...EMPTY, ...v1 };
    saveProgress(migrated);
    try {
      localStorage.removeItem(KEY_V1);
    } catch (e) {}
    return migrated;
  }
  return { ...EMPTY };
}

export function saveProgress(p) {
  try {
    localStorage.setItem(KEY_V2, JSON.stringify(p));
  } catch (e) {}
}

export function resetProgress() {
  try {
    localStorage.removeItem(KEY_V2);
  } catch (e) {}
  return { ...EMPTY };
}
