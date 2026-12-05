// Bloque N: palabras y frases de Natalia (P + L + M + S + N + vocales)
export default {
  id: "n",
  letter: "N",
  short: "La N",
  character: "La nariz N 👃",
  color: "from-lime-300 to-green-400",
  emoji: "👃",
  syllables: ["na", "ne", "ni", "no", "nu"],
  invSyl: ["an", "en", "in", "on", "un"], // TEMP(natalia): "ul" -> "un"
  sylWords: [
    { w: "nata", e: "🍮", syl: "na" },
    { w: "nena", e: "👧", syl: "ne" },
    { w: "nieto", e: "👴", syl: "ni" },
    { w: "noria", e: "🎡", syl: "no" }, // TEMP(natalia): palabra con "no" pendiente
    { w: "nube", e: "☁️", syl: "nu" }, // TEMP(natalia): palabra con "nu" pendiente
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
    { w: "nata", e: "🍮" },
    { w: "nieto", e: "👴" },
    { w: "noria", e: "🎡" }, // TEMP(natalia)
    { w: "nube", e: "☁️" }, // TEMP(natalia)
  ],
  sentences: {
    short: [
      { text: "La lana me pesa", emoji: "🧶" },
      { text: "la nata y la miel", emoji: "🍯" },
      { text: "la mano del nieto", emoji: "✋" }, // TEMP(natalia): frase corta pendiente
    ],
    long: [
      { text: "Pepe es el nieto de Lola", emoji: "👴" },
      { text: "la leona no es mala, solo ama las amapolas", emoji: "🌺" },
    ],
  },
};
