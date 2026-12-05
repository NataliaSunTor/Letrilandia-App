// Tests de perfiles y progreso (localStorage simulado antes de importar)
import test from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};

const storage = await import("../src/lib/storage.js");

test("primer uso: no hay perfil hasta que se crea uno (se pide el nombre)", () => {
  assert.deepEqual(storage.listProfiles(), []);
  assert.equal(storage.getActiveProfile(), null);
});

test("crear perfil guarda el nombre del niño y genera un id limpio", () => {
  const p = storage.createProfile("Lucía");
  assert.equal(p.name, "Lucía");
  assert.equal(p.id, "lucia");
  assert.deepEqual(storage.listProfiles(), [p]);
});

test("el perfil activo se guarda y cada perfil tiene su progreso aparte", () => {
  const a = storage.createProfile("Ana");
  storage.setActiveProfile(a.id);
  assert.equal(storage.getActiveProfile().id, a.id);
  assert.deepEqual(storage.loadProgress(a.id), { completed: {}, stars: 0 });
  storage.saveProgress(a.id, { completed: { p: 3 }, stars: 15 });
  assert.equal(storage.loadProgress(a.id).stars, 15);
  const b = storage.createProfile("Luis");
  assert.equal(storage.loadProgress(b.id).stars, 0);
  assert.equal(storage.getActiveProfile().id, a.id); // no cambia solo
});

test("si el id ya existe se le añade un sufijo", () => {
  const p = storage.createProfile("Ana");
  assert.equal(p.id, "ana-2");
});

test("resetProgress devuelve el progreso vacío", () => {
  const p = storage.listProfiles()[0];
  storage.saveProgress(p.id, { completed: { p: 5 }, stars: 25 });
  assert.deepEqual(storage.resetProgress(p.id), { completed: {}, stars: 0 });
});
