// Tests del aviso de fallos para el límite de 3 por nivel (#50)
import test from "node:test";
import assert from "node:assert/strict";

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
};

const stats = await import("../src/lib/stats.js");
const feedback = await import("../src/lib/feedback.js");

test("buzz avisa al listener de fallos y registra el fallo en stats", () => {
  let calls = 0;
  feedback.setFailListener(() => {
    calls += 1;
  });
  stats.setStatsProfile("ana");
  stats.statsBegin("p", "build");
  feedback.buzz();
  feedback.buzz();
  assert.equal(calls, 2);
  assert.deepEqual(stats.getStats("ana").p.build, { ok: 0, fail: 2 });
});

test("sin listener, buzz solo registra el fallo", () => {
  feedback.setFailListener(null);
  stats.statsBegin("p", "build");
  feedback.buzz();
  assert.deepEqual(stats.getStats("ana").p.build, { ok: 0, fail: 3 });
});
