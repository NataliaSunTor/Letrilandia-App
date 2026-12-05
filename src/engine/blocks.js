import { VOWELS, VOWEL_WORDS } from "../data/index.js";
import { shuffle, pick, distractors } from "./options.js";

// 20 niveles en 4 franjas:
//  1-5   letra del bloque y sílabas (leer, escribir, decir, reconocer)
//  6-10  + palabras de 2 sílabas con la letra del bloque
//  11-15 + palabras de 2-3 sílabas con todas las letras aprendidas
//  16-18 + frases cortas (leer en voz alta)
//  19-20 + frases largas (leer en voz alta); el 20 es la gran frase final

function nSyllables(w) {
  const m = w.toLowerCase().match(/[aeiouáéíóúü]+/g);
  return m ? m.length : 1;
}

export function makeExercises(block, level) {
  if (block.vowelsOnly) return makeVowelExercises(level);

  const exs = [];
  const syl = block.syllables;
  const words = block.words;
  const sylWords = block.sylWords;
  const twoSyl = words.filter((w) => nSyllables(w.w) === 2);
  const threeSyl = words.filter((w) => nSyllables(w.w) >= 3);
  const pool2 = twoSyl.length >= 3 ? twoSyl : words;
  const pool3 = threeSyl.length >= 2 ? threeSyl : words;
  const letter = block.letter.toLowerCase();

  // ---------- Franja 1-5: letra y sílabas ----------
  if (level === 1) {
    exs.push({ type: "intro" });
    exs.push({ type: "trace", target: letter });
  } else if (level === 2) {
    pick(syl, 2).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle([s, ...distractors(syl, s, 2)]),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    exs.push({ type: "trace", target: letter });
  } else if (level === 3) {
    pick(syl, 3).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle([s, ...distractors(syl, s, 3)]),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    exs.push({ type: "readaloud", target: letter, kind: "letter" });
  } else if (level === 4) {
    pick(syl, 3).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle(syl),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({ type: "trace", target: s });
    exs.push({ type: "readaloud", target: s, kind: "syl" });
  } else if (level === 5) {
    pick(sylWords, 2).forEach((wd) =>
      exs.push({
        type: "firstsyl",
        word: wd.w,
        emoji: wd.e,
        syl: wd.syl,
        options: shuffle([wd.syl, ...distractors(syl, wd.syl, 2)]),
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({ type: "readaloud", target: s, kind: "syl" });
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  }
  // ---------- Franja 6-10: palabras de 2 sílabas con la letra del bloque ----------
  else if (level === 6) {
    pick(pool2, 2).forEach((wd) => {
      const other = pick(
        words.filter((x) => x.w !== wd.w),
        1
      )[0];
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, other.e]),
      });
    });
    exs.push({ type: "readaloud", target: pick(pool2, 1)[0].w, kind: "word", emoji: pick(pool2, 1)[0].e });
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 7) {
    pick(pool2, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        2
      ).map((x) => x.e);
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, ...others]),
      });
    });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 8) {
    pick(pool2, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        2
      ).map((x) => x.w);
      exs.push({
        type: "pickword",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.w, ...others]),
      });
    });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 9) {
    exs.push({ type: "trace", target: letter });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "build", word: wd.w, emoji: wd.e })
    );
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
  } else if (level === 10) {
    // repaso de la franja 1-10
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "Repaso: ¿cuál es esta sílaba? 👂",
    });
    const sw = pick(sylWords, 1)[0];
    exs.push({
      type: "firstsyl",
      word: sw.w,
      emoji: sw.e,
      syl: sw.syl,
      options: shuffle(syl),
    });
    const wd = pick(pool2, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.e);
    exs.push({
      type: "read",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.e, ...others]),
    });
    exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 11-15: palabras de 2-3 sílabas, todas las letras ----------
  else if (level === 11) {
    pick(pool3, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        3
      ).map((x) => x.e);
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, ...others]),
      });
    });
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
    exs.push({ type: "build", word: lw.w, emoji: lw.e });
  } else if (level === 12) {
    pick(pool3, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        3
      ).map((x) => x.w);
      exs.push({
        type: "pickword",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.w, ...others]),
      });
    });
    pick(pool3, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
  } else if (level === 13) {
    pick(words, 3).forEach((wd) => {
      const idx = wd.w.split("").findIndex((l, i) => VOWELS.includes(l) && i > 0);
      if (idx > 0)
        exs.push({
          type: "fill",
          word: wd.w,
          emoji: wd.e,
          missing: idx,
          options: shuffle(VOWELS),
        });
    });
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
    exs.push({ type: "build", word: lw.w, emoji: lw.e });
  } else if (level === 14) {
    exs.push({ type: "trace", target: pick(syl, 1)[0] });
    pick(pool3, 2).forEach((wd) =>
      exs.push({ type: "build", word: wd.w, emoji: wd.e })
    );
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
  } else if (level === 15) {
    // repaso de la franja 11-15
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "Repaso: ¿cuál es esta sílaba? 👂",
    });
    const wd = pick(pool3, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.w);
    exs.push({
      type: "pickword",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.w, ...others]),
    });
    exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 16-18: frases cortas (leer en voz alta) ----------
  else if (level === 16) {
    pick(block.sentences.short, 2).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "¿Cuál es esta sílaba? 👂",
    });
  } else if (level === 17) {
    pick(block.sentences.short, 3).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
  } else if (level === 18) {
    const sn = pick(block.sentences.short, 1)[0];
    exs.push({
      type: "readaloud",
      target: sn.text,
      kind: "sentence",
      emoji: sn.emoji,
    });
    const wd = pick(pool3, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.w);
    exs.push({
      type: "pickword",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.w, ...others]),
    });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 19-20: frases largas (leer en voz alta) ----------
  else if (level === 19) {
    pick(block.sentences.long, 2).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
  } else {
    // 20: ¡la gran frase final!
    const sn = block.sentences.long[block.sentences.long.length - 1];
    exs.push({
      type: "readaloud",
      target: sn.text,
      kind: "sentence",
      emoji: sn.emoji,
    });
  }
  return exs;
}

// Bloque de vocales: misma estructura de franjas
export function makeVowelExercises(level) {
  const exs = [];
  if (level === 1) {
    exs.push({ type: "intro" });
    exs.push({ type: "trace", target: "a" });
  } else if (level === 2) {
    pick(VOWELS, 2).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle([v, ...distractors(VOWELS, v, 2)]),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "trace", target: "e" });
  } else if (level === 3) {
    pick(VOWELS, 2).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle([v, ...distractors(VOWELS, v, 3)]),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "readaloud", target: "i", kind: "letter" });
  } else if (level === 4) {
    pick(VOWELS, 3).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle(VOWELS),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "trace", target: "o" });
    exs.push({ type: "readaloud", target: "u", kind: "letter" });
  } else if (level === 5) {
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "firstvowel",
        word: wd.w,
        emoji: wd.e,
        v: wd.v,
        options: shuffle([wd.v, ...distractors(VOWELS, wd.v, 2)]),
      })
    );
    exs.push({ type: "readaloud", target: pick(VOWEL_WORDS, 1)[0].w, kind: "word", emoji: pick(VOWEL_WORDS, 1)[0].e });
  } else if (level >= 6 && level <= 10) {
    // palabras con vocal inicial, en voz alta
    pick(VOWEL_WORDS, 3).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "firstvowel",
        word: wd.w,
        emoji: wd.e,
        v: wd.v,
        options: shuffle(VOWELS),
      })
    );
  } else if (level >= 11 && level <= 15) {
    pick(VOWEL_WORDS, 3).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "fill",
        word: wd.w,
        emoji: wd.e,
        missing: 0,
        options: shuffle(VOWELS),
      })
    );
  } else if (level >= 16 && level <= 18) {
    // frases cortas: combinaciones de vocales
    pick(["a e", "i o", "o u", "a i", "e u"], 3).forEach((t) =>
      exs.push({ type: "readaloud", target: t, kind: "sentence", emoji: "👄" })
    );
  } else if (level === 19) {
    exs.push({ type: "readaloud", target: "a e i o", kind: "sentence", emoji: "👄" });
    exs.push({ type: "readaloud", target: "e i o u", kind: "sentence", emoji: "👄" });
  } else {
    // 20: todas las vocales
    exs.push({ type: "readaloud", target: "a e i o u", kind: "sentence", emoji: "👑" });
  }
  return exs;
}
