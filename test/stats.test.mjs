// Tests de estadísticas por perfil (localStorage simulado antes de importar)
import test from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};

const stats = await import("../src/lib/stats.js");

test("se registran aciertos y fallos del perfil activo", () => {
  stats.setStatsProfile("ana");
  stats.statsBegin("p", "read");
  stats.statsRecord(true);
  stats.statsRecord(false);
  assert.deepEqual(stats.getStats("ana").p.read, { ok: 1, fail: 1 });
});

test("las estadísticas son independientes por perfil", () => {
  stats.setStatsProfile("luis");
  stats.statsBegin("l", "listen");
  stats.statsRecord(false);
  assert.deepEqual(stats.getStats("luis").l.listen, { ok: 0, fail: 1 });
  assert.deepEqual(stats.getStats("ana").l, undefined);
});

test("resetStats borra solo el perfil indicado", () => {
  stats.resetStats("luis");
  assert.deepEqual(stats.getStats("luis"), {});
  assert.ok(stats.getStats("ana").p);
});
