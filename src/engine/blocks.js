import { VOWELS, VOWEL_WORDS } from "../data/index.js";
import { shuffle, pick, distractors } from "./options.js";

// Motor de niveles dirigido por tabla: LEVEL_PLAN[nivel-1] es una "receta"
// (ctx) => ejercicio[]. Cada receta genera los ejercicios de ese nivel usando
// los datos del bloque (ctx) y las funciones puras de options.js.
//
// 20 niveles en 4 franjas:
//  1-5   letra del bloque y sílabas (leer, escribir, decir, reconocer)
//  6-10  + palabras de 2 sílabas con la letra del bloque
//  11-15 + palabras de 2-3 sílabas con todas las letras aprendidas
//  16-18 + frases cortas (leer en voz alta)
//  19    + frases largas (leer en voz alta)
//  20    nivel final largo: la gran frase + mezcla de todos los ejercicios hechos

function nSyllables(w) {
  const m = w.toLowerCase().match(/[aeiouáéíóúü]+/g);
  return m ? m.length : 1;
}

// Contexto que se pasa a cada receta de nivel
function blockCtx(block) {
  const words = block.words;
  const twoSyl = words.filter((w) => nSyllables(w.w) === 2);
  const threeSyl = words.filter((w) => nSyllables(w.w) >= 3);
  return {
    block,
    syl: block.syllables,
    inv: block.invSyl || [],
    words,
    sylWords: block.sylWords,
    pool2: twoSyl.length >= 3 ? twoSyl : words,
    pool3: threeSyl.length >= 2 ? threeSyl : words,
    letter: block.letter.toLowerCase(),
    sentences: block.sentences,
  };
}

// ---------- Recetas reutilizables ----------

function listenSyl(ctx, n, nDistract) {
  return pick(ctx.syl, n).map((s) => ({
    type: "listen",
    target: s,
    options: nDistract
      ? shuffle([s, ...distractors(ctx.syl, s, nDistract)])
      : shuffle(ctx.syl),
    prompt: "Escucha y toca la sílaba 👂",
  }));
}

function listenSylRepaso(ctx) {
  const s = pick(ctx.syl, 1)[0];
  return {
    type: "listen",
    target: s,
    options: shuffle(ctx.syl),
    prompt: "Repaso: ¿cuál es esta sílaba? 👂",
  };
}

// Sílabas inversas (al, am, is, os...): se oyen y se tocan (issue #20).
// El componente es el mismo ListenPick; aquí solo cambia el conjunto de datos.
function listenInvSyl(ctx, n) {
  if (!ctx.inv.length) return []; // bloque sin sílabas inversas (p. ej. Ñ)
  return pick(ctx.inv, n).map((s) => ({
    type: "listeninv",
    target: s,
    options: shuffle([s, ...distractors(ctx.inv, s, 3)]),
    prompt: "Escucha y toca la sílaba inversa 👂",
  }));
}

function readWordPict(ctx, wd, nOthers) {
  const others = pick(
    ctx.words.filter((x) => x.w !== wd.w),
    nOthers
  ).map((x) => x.e);
  return {
    type: "read",
    word: wd.w,
    emoji: wd.e,
    options: shuffle([wd.e, ...others]),
  };
}

function pickWordText(ctx, wd, nOthers) {
  const others = pick(
    ctx.words.filter((x) => x.w !== wd.w),
    nOthers
  ).map((x) => x.w);
  return {
    type: "pickword",
    word: wd.w,
    emoji: wd.e,
    options: shuffle([wd.w, ...others]),
  };
}

function readAloudWord(wd) {
  return { type: "readaloud", target: wd.w, kind: "word", emoji: wd.e };
}

function buildWord(wd) {
  return { type: "build", word: wd.w, emoji: wd.e };
}

function readAloudSentence(sn) {
  return { type: "readaloud", target: sn.text, kind: "sentence", emoji: sn.emoji };
}

// ---------- LEVEL_PLAN: 20 recetas, una por nivel ----------
// El orden de las llamadas a pick/shuffle dentro de cada receta es el mismo
// que el del generador anterior (if/else), para no cambiar el comportamiento.

export const LEVEL_PLAN = [
  // 1: intro + trazar la letra
  (ctx) => [{ type: "intro" }, { type: "trace", target: ctx.letter }],
  // 2: escuchar sílabas + trazar la letra
  (ctx) => [...listenSyl(ctx, 2, 2), { type: "trace", target: ctx.letter }],
  // 3: escuchar sílabas + leer la letra en voz alta
  (ctx) => [
    ...listenSyl(ctx, 3, 3),
    { type: "readaloud", target: ctx.letter, kind: "letter" },
  ],
  // 4: escuchar todas las sílabas + trazar y leer una sílaba
  (ctx) => {
    const listens = listenSyl(ctx, 3, 0);
    const s = pick(ctx.syl, 1)[0];
    return [
      ...listens,
      { type: "trace", target: s },
      { type: "readaloud", target: s, kind: "syl" },
    ];
  },
  // 5: sílaba inicial de palabras + leer sílaba + construir palabra
  (ctx) => {
    const firstsyls = pick(ctx.sylWords, 2).map((wd) => ({
      type: "firstsyl",
      word: wd.w,
      emoji: wd.e,
      syl: wd.syl,
      options: shuffle([wd.syl, ...distractors(ctx.syl, wd.syl, 2)]),
    }));
    const s = pick(ctx.syl, 1)[0];
    const b = pick(ctx.pool2, 1)[0];
    return [
      ...firstsyls,
      { type: "readaloud", target: s, kind: "syl" },
      buildWord(b),
    ];
  },
  // 6: leer palabra -> pictograma + leer palabra en voz alta + construir
  (ctx) => {
    const reads = pick(ctx.pool2, 2).map((wd) => {
      const other = pick(
        ctx.words.filter((x) => x.w !== wd.w),
        1
      )[0];
      return {
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, other.e]),
      };
    });
    const readaloud = {
      type: "readaloud",
      target: pick(ctx.pool2, 1)[0].w,
      kind: "word",
      emoji: pick(ctx.pool2, 1)[0].e,
    };
    const b = pick(ctx.pool2, 1)[0];
    return [...reads, readaloud, buildWord(b)];
  },
  // 7: leer palabra -> pictograma (2 distractores) + 2 en voz alta + construir
  (ctx) => {
    const reads = pick(ctx.pool2, 2).map((wd) => readWordPict(ctx, wd, 2));
    const readalouds = pick(ctx.pool2, 2).map(readAloudWord);
    const b = pick(ctx.pool2, 1)[0];
    return [...reads, ...readalouds, buildWord(b)];
  },
  // 8: sílaba inversa + oír palabra -> texto + 2 en voz alta + construir
  (ctx) => {
    const picks = pick(ctx.pool2, 2).map((wd) => pickWordText(ctx, wd, 2));
    const readalouds = pick(ctx.pool2, 2).map(readAloudWord);
    const b = pick(ctx.pool2, 1)[0];
    return [...listenInvSyl(ctx, 1), ...picks, ...readalouds, buildWord(b)];
  },
  // 9: trazar la letra + 2 construir + 2 en voz alta
  (ctx) => [
    { type: "trace", target: ctx.letter },
    ...pick(ctx.pool2, 2).map(buildWord),
    ...pick(ctx.pool2, 2).map(readAloudWord),
  ],
  // 10: repaso de la franja 1-10
  (ctx) => {
    const repaso = listenSylRepaso(ctx);
    const sw = pick(ctx.sylWords, 1)[0];
    const firstsyl = {
      type: "firstsyl",
      word: sw.w,
      emoji: sw.e,
      syl: sw.syl,
      options: shuffle(ctx.syl),
    };
    const wd = pick(ctx.pool2, 1)[0];
    return [repaso, ...listenInvSyl(ctx, 1), firstsyl, readWordPict(ctx, wd, 2), readAloudWord(wd), buildWord(wd)];
  },
  // 11: palabras 2-3 sílabas -> pictograma + en voz alta + construir
  (ctx) => {
    const reads = pick(ctx.pool3, 2).map((wd) => readWordPict(ctx, wd, 3));
    const lw = pick(ctx.pool3, 1)[0];
    return [...reads, readAloudWord(lw), buildWord(lw)];
  },
  // 12: oír palabra 2-3 sílabas -> texto + 2 en voz alta
  (ctx) => [
    ...pick(ctx.pool3, 2).map((wd) => pickWordText(ctx, wd, 3)),
    ...pick(ctx.pool3, 2).map(readAloudWord),
  ],
  // 13: letra que falta en la palabra + en voz alta + construir
  (ctx) => {
    const fills = [];
    pick(ctx.words, 3).forEach((wd) => {
      const idx = wd.w.split("").findIndex((l, i) => VOWELS.includes(l) && i > 0);
      if (idx > 0)
        fills.push({
          type: "fill",
          word: wd.w,
          emoji: wd.e,
          missing: idx,
          options: shuffle(VOWELS),
        });
    });
    const lw = pick(ctx.pool3, 1)[0];
    return [...fills, readAloudWord(lw), buildWord(lw)];
  },
  // 14: trazar sílaba + 2 construir + en voz alta
  (ctx) => {
    const trace = { type: "trace", target: pick(ctx.syl, 1)[0] };
    const builds = pick(ctx.pool3, 2).map(buildWord);
    const lw = pick(ctx.pool3, 1)[0];
    return [trace, ...builds, readAloudWord(lw)];
  },
  // 15: repaso de la franja 11-15 + sílaba inversa en voz alta
  (ctx) => {
    const repaso = listenSylRepaso(ctx);
    const wd = pick(ctx.pool3, 1)[0];
    const invEx = ctx.inv.length
      ? [{ type: "readaloud", target: pick(ctx.inv, 1)[0], kind: "syl" }]
      : [];
    return [repaso, ...invEx, pickWordText(ctx, wd, 2), readAloudWord(wd), buildWord(wd)];
  },
  // 16: 2 frases cortas en voz alta + repaso de sílaba
  (ctx) => {
    const sentences = pick(ctx.sentences.short, 2).map(readAloudSentence);
    const s = pick(ctx.syl, 1)[0];
    return [
      ...sentences,
      {
        type: "listen",
        target: s,
        options: shuffle(ctx.syl),
        prompt: "¿Cuál es esta sílaba? 👂",
      },
    ];
  },
  // 17: 3 frases cortas en voz alta
  (ctx) => pick(ctx.sentences.short, 3).map(readAloudSentence),
  // 18: frase corta en voz alta + oír palabra -> texto + construir
  (ctx) => {
    const sn = pick(ctx.sentences.short, 1)[0];
    const wd = pick(ctx.pool3, 1)[0];
    return [readAloudSentence(sn), pickWordText(ctx, wd, 2), buildWord(wd)];
  },
  // 19: 2 frases largas en voz alta
  (ctx) => pick(ctx.sentences.long, 2).map(readAloudSentence),
  // 20: ¡nivel final largo! La gran frase + mezcla de todos los ejercicios hechos
  (ctx) => {
    const gran = readAloudSentence(ctx.sentences.long[ctx.sentences.long.length - 1]);
    const wd = pick(ctx.pool3, 1)[0];
    const sw = pick(ctx.sylWords, 1)[0];
    return [
      { type: "trace", target: ctx.letter },
      ...listenSyl(ctx, 1, 2),
      readWordPict(ctx, wd, 2),
      pickWordText(ctx, wd, 2),
      {
        type: "firstsyl",
        word: sw.w,
        emoji: sw.e,
        syl: sw.syl,
        options: shuffle(ctx.syl),
      },
      buildWord(wd),
      readAloudWord(wd),
      gran,
    ];
  },
];

// ---------- Bloque de vocales: misma estructura, tabla propia ----------

function listenVowel(v, nDistract) {
  return {
    type: "listen",
    target: v,
    options: nDistract
      ? shuffle([v, ...distractors(VOWELS, v, nDistract)])
      : shuffle(VOWELS),
    prompt: "Escucha y toca la vocal 👂",
    big: true,
  };
}

const VOWEL_WORDS_MID = [
  // 6-10: 3 palabras en voz alta + 2 de vocal inicial
  () => [
    ...pick(VOWEL_WORDS, 3).map((wd) => ({
      type: "readaloud",
      target: wd.w,
      kind: "word",
      emoji: wd.e,
    })),
    ...pick(VOWEL_WORDS, 2).map((wd) => ({
      type: "firstvowel",
      word: wd.w,
      emoji: wd.e,
      v: wd.v,
      options: shuffle(VOWELS),
    })),
  ],
  // 11-15: 3 palabras en voz alta + 2 de letra que falta
  () => [
    ...pick(VOWEL_WORDS, 3).map((wd) => ({
      type: "readaloud",
      target: wd.w,
      kind: "word",
      emoji: wd.e,
    })),
    ...pick(VOWEL_WORDS, 2).map((wd) => ({
      type: "fill",
      word: wd.w,
      emoji: wd.e,
      missing: 0,
      options: shuffle(VOWELS),
    })),
  ],
  // 16-18: combinaciones de vocales en voz alta
  () =>
    pick(["a e", "i o", "o u", "a i", "e u"], 3).map((t) => ({
      type: "readaloud",
      target: t,
      kind: "sentence",
      emoji: "👄",
    })),
];

export const VOWEL_LEVEL_PLAN = [
  // 1
  () => [{ type: "intro" }, { type: "trace", target: "a" }],
  // 2
  () => [...pick(VOWELS, 2).map((v) => listenVowel(v, 2)), { type: "trace", target: "e" }],
  // 3
  () => [
    ...pick(VOWELS, 2).map((v) => listenVowel(v, 3)),
    { type: "readaloud", target: "i", kind: "letter" },
  ],
  // 4
  () => [
    ...pick(VOWELS, 3).map((v) => listenVowel(v, 0)),
    { type: "trace", target: "o" },
    { type: "readaloud", target: "u", kind: "letter" },
  ],
  // 5
  () => [
    ...pick(VOWEL_WORDS, 2).map((wd) => ({
      type: "firstvowel",
      word: wd.w,
      emoji: wd.e,
      v: wd.v,
      options: shuffle([wd.v, ...distractors(VOWELS, wd.v, 2)]),
    })),
    {
      type: "readaloud",
      target: pick(VOWEL_WORDS, 1)[0].w,
      kind: "word",
      emoji: pick(VOWEL_WORDS, 1)[0].e,
    },
  ],
  // 6-10
  VOWEL_WORDS_MID[0],
  VOWEL_WORDS_MID[0],
  VOWEL_WORDS_MID[0],
  VOWEL_WORDS_MID[0],
  VOWEL_WORDS_MID[0],
  // 11-15
  VOWEL_WORDS_MID[1],
  VOWEL_WORDS_MID[1],
  VOWEL_WORDS_MID[1],
  VOWEL_WORDS_MID[1],
  VOWEL_WORDS_MID[1],
  // 16-18
  VOWEL_WORDS_MID[2],
  VOWEL_WORDS_MID[2],
  VOWEL_WORDS_MID[2],
  // 19
  () => [
    { type: "readaloud", target: "a e i o", kind: "sentence", emoji: "👄" },
    { type: "readaloud", target: "e i o u", kind: "sentence", emoji: "👄" },
  ],
  // 20: mezcla final de vocales (trazar, oír, palabra, gran frase...)
  () => [
    { type: "trace", target: "a" },
    ...pick(VOWELS, 2).map((v) => listenVowel(v, 2)),
    ...pick(VOWEL_WORDS, 1).map((wd) => ({
      type: "firstvowel",
      word: wd.w,
      emoji: wd.e,
      v: wd.v,
      options: shuffle(VOWELS),
    })),
    ...pick(VOWEL_WORDS, 1).map((wd) => ({
      type: "readaloud",
      target: wd.w,
      kind: "word",
      emoji: wd.e,
    })),
    { type: "readaloud", target: "a e i o u", kind: "sentence", emoji: "👑" },
  ],
];

// ---------- API pública ----------

export function makeExercises(block, level) {
  if (block.vowelsOnly) return makeVowelExercises(level);
  const recipe = LEVEL_PLAN[level - 1];
  if (!recipe) return [];
  return recipe(blockCtx(block));
}

export function makeVowelExercises(level) {
  const recipe = VOWEL_LEVEL_PLAN[level - 1];
  if (!recipe) return [];
  return recipe({});
}
