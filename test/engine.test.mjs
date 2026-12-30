// Tests del motor y de la regla de contenido de Natalia:
// solo letras ya vistas por bloque (LL aparte, "y" solo como conjunción)
import test from "node:test";
import assert from "node:assert/strict";

const { BLOCKS, N_LEVELS, validateBlocks } = await import("../src/data/index.js");
const {
  LEVEL_PLAN,
  VOWEL_LEVEL_PLAN,
  makeExercises,
  makeVowelExercises,
} = await import("../src/engine/blocks.js");
const { makeReviewBlock } = await import("../src/engine/review.js");

test("validateBlocks: ningún bloque usa letras aún no vistas", () => {
  assert.deepEqual(validateBlocks(), []);
});

test("solo se usan sílabas que existen en alguna palabra (ÑI no existe)", () => {
  for (const b of BLOCKS) {
    if (b.vowelsOnly) continue;
    const conPalabra = new Set((b.sylWords || []).map((w) => w.syl));
    for (const s of b.syllables)
      assert.ok(conPalabra.has(s), `${b.id}: la sílaba ${s} no tiene palabra`);
  }
});

test("sin dibujos (#51): solo 'read' (palabra→dibujo) mantiene pictogramas", () => {
  let reads = 0;
  for (const b of BLOCKS) {
    for (let lvl = 1; lvl <= N_LEVELS; lvl++) {
      const exs = b.vowelsOnly ? makeVowelExercises(lvl) : makeExercises(b, lvl);
      for (const ex of exs) {
        if (ex.type === "read") reads += 1;
        if (ex.type === "pickword")
          assert.ok(
            ex.options.every((o) => /^[a-záéíóúñ]+$/i.test(o)),
            `${b.id} nivel ${lvl}: pickword con opciones que no son palabras`
          );
      }
    }
  }
  assert.ok(reads > 0, "debe existir el ejercicio read de palabra -> dibujo");
});

test("sin actividades de dibujar ni escribir (#58)", () => {
  for (const b of BLOCKS) {
    for (let lvl = 1; lvl <= N_LEVELS; lvl++) {
      const exs = b.vowelsOnly ? makeVowelExercises(lvl) : makeExercises(b, lvl);
      for (const ex of exs) {
        assert.ok(
          ex.type !== "trace" && ex.type !== "build",
          `${b.id} nivel ${lvl}: actividad retirada ${ex.type}`
        );
      }
    }
  }
});

test("el nivel 20 es largo y mezcla los ejercicios restantes", () => {
  for (const b of BLOCKS) {
    const exs = b.vowelsOnly ? makeVowelExercises(20) : makeExercises(b, 20);
    assert.ok(exs.length >= 5, `${b.id}: nivel 20 solo tiene ${exs.length} ejercicios`);
    const tipos = new Set(exs.map((e) => e.type));
    assert.ok(tipos.has("readaloud"), `${b.id}: el nivel 20 debe incluir leer en voz alta`);
    const minTipos = b.vowelsOnly ? 3 : 4;
    assert.ok(tipos.size >= minTipos, `${b.id}: el 20 mezcla pocos tipos (${[...tipos].join(",")})`);
  }
});

test("hay 20 recetas de nivel por bloque", () => {
  assert.equal(LEVEL_PLAN.length, N_LEVELS);
  assert.equal(VOWEL_LEVEL_PLAN.length, N_LEVELS);
});

test("todos los bloques generan ejercicios no vacíos en los 20 niveles", () => {
  for (const b of BLOCKS) {
    for (let lvl = 1; lvl <= N_LEVELS; lvl++) {
      const exs = b.vowelsOnly ? makeVowelExercises(lvl) : makeExercises(b, lvl);
      assert.ok(exs.length > 0, `${b.id} nivel ${lvl} sin ejercicios`);
      for (const ex of exs) assert.ok(ex.type, `${b.id} nivel ${lvl}: ejercicio sin type`);
    }
  }
});

test("el repaso global mezcla solo bloques con progreso", () => {
  const getDone = (id) => (id === "p" || id === "l" ? 3 : 0);
  const rb = makeReviewBlock(BLOCKS, getDone);
  assert.equal(rb.id, "repaso");
  assert.ok(rb.words.length > 0);
  assert.ok(rb.sentences.short.length > 0);
});
