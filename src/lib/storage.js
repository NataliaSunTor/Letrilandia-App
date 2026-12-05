// Progreso persistente en localStorage, con clave versionada, migración y multi-perfil (#17)
const KEY_V2 = "letrilandia-v2"; // clave legacy (perfil por defecto)
const KEY_V1 = "letrilandia-gabi-v1"; // clave del prototipo original
const PROFILES_KEY = "letrilandia-v2-profiles";
const ACTIVE_KEY = "letrilandia-v2-active";

const EMPTY = { completed: {}, stars: 0 };

const pkey = (pid) => `${KEY_V2}:${pid || "default"}`;

function read(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function write(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) { /* sin acceso a storage: se ignora */ }
}

// ---------- Perfiles (varios niños) ----------

export function listProfiles() {
  const p = read(PROFILES_KEY);
  if (Array.isArray(p)) return p.filter((x) => x && x.id && x.name);
  return []; // primer uso: todavía no hay perfiles, se pregunta el nombre en Welcome
}

export function createProfile(name) {
  const profiles = listProfiles();
  const base =
    (name || "nuevo")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "perfil";
  let id = base;
  let n = 2;
  while (profiles.some((p) => p.id === id)) id = `${base}-${n++}`;
  const prof = { id, name: (name || "Nuevo").trim() || "Nuevo" };
  write(PROFILES_KEY, [...profiles, prof]);
  return prof;
}

export function getActiveProfile() {
  const id = read(ACTIVE_KEY);
  const profiles = listProfiles();
  return profiles.find((p) => p.id === id) || profiles[0] || null;
}

export function setActiveProfile(id) {
  write(ACTIVE_KEY, id);
}

// ---------- Progreso por perfil ----------

export function loadProgress(pid) {
  const v2 = read(pkey(pid)) || read(KEY_V2); // compat: clave legacy sin perfil
  if (v2 && typeof v2 === "object") return { ...EMPTY, ...v2 };
  // migrar la v1 del prototipo si existe
  const v1 = read(KEY_V1);
  if (v1 && typeof v1 === "object") {
    const migrated = { ...EMPTY, ...v1 };
    saveProgress(pid, migrated);
    try {
      localStorage.removeItem(KEY_V1);
    } catch (e) { /* sin acceso a storage: se ignora */ }
    return migrated;
  }
  return { ...EMPTY };
}

export function saveProgress(pid, p) {
  write(pkey(pid), p);
}

export function resetProgress(pid) {
  try {
    localStorage.removeItem(pkey(pid));
  } catch (e) { /* sin acceso a storage: se ignora */ }
  return { ...EMPTY };
}
