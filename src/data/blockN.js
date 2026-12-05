// Bloque N: palabras y frases de Natalia. Solo letras vistas: P + L + M + S + N + vocales.
// Regla de Natalia: nata/nieto tienen T (aún no vista) -> fuera; sin palabra con na/ni/no/nu,
// de momento solo queda la sílaba "ne". TEMP(natalia): falta palabra con na, ni, no o nu.
export default {
  id: "n",
  letter: "N",
  short: "La N",
  character: "La nariz N 👃",
  color: "from-lime-300 to-green-400",
  emoji: "👃",
  syllables: ["ne"],
  invSyl: ["an", "en", "in", "on", "un"],
  sylWords: [
    { w: "nena", e: "👧", syl: "ne" },
    { w: "nene", e: "👦", syl: "ne" },
  ],
  words: [
    { w: "nena", e: "👧" },
    { w: "nene", e: "👦" },
    { w: "enano", e: "🧙" },
    { w: "pino", e: "🌲" },
    { w: "luna", e: "🌙" },
    { w: "peine", e: "🪮" },
    { w: "mano", e: "✋" },
    { w: "mono", e: "🐒" },
    { w: "molino", e: "🌬️" },
  ],
  sentences: {
    short: [
      { text: "La lana me pesa", emoji: "🧶" },
      // TEMP(natalia): las originales tenían nata/nieto (T aún no vista); adaptadas:
      { text: "la miel y el pino", emoji: "🍯" },
      { text: "la mano y el mono", emoji: "✋" },
    ],
    long: [
      // TEMP(natalia): "Pepe es el nieto de Lola" -> adaptada (nieto tiene T):
      { text: "la luna y el pino", emoji: "🌙" },
      { text: "la leona no es mala, solo ama las amapolas", emoji: "🌺" },
    ],
  },
};
