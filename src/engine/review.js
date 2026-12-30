// Modo repaso global (issue #22): pseudo-bloque que mezcla todas las letras
// ya desbloqueadas (con al menos 1 nivel completado) para un examen aleatorio.
export function makeReviewBlock(blocks, getDone) {
  const parts = blocks.filter((b) => !b.vowelsOnly && (getDone(b.id) || 0) > 0);
  const pool = parts.length ? parts : blocks.filter((b) => !b.vowelsOnly).slice(0, 1);
  const uniqBy = (arr, fn) => {
    const s = new Set();
    return arr.filter((x) => {
      const k = fn(x);
      if (s.has(k)) return false;
      s.add(k);
      return true;
    });
  };
  return {
    id: "repaso",
    letter: "a", // letra neutra siempre conocida para los ejercicios de repaso
    short: "Repaso",
    character: "Repaso global 🎲",
    color: "from-cyan-300 to-sky-400",
    emoji: "🎲",
    syllables: uniqBy(pool.flatMap((b) => b.syllables), (s) => s),
    invSyl: uniqBy(pool.flatMap((b) => b.invSyl || []), (s) => s),
    sylWords: uniqBy(pool.flatMap((b) => b.sylWords), (w) => w.w),
    words: uniqBy(pool.flatMap((b) => b.words), (w) => w.w),
    sentences: {
      short: uniqBy(pool.flatMap((b) => b.sentences.short), (s) => s.text),
      long: uniqBy(pool.flatMap((b) => b.sentences.long), (s) => s.text),
    },
  };
}
