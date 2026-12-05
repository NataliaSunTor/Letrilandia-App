// Bloque S: palabras y frases de Natalia. Solo letras vistas: P + L + M + S + vocales.
// Regla de Natalia: sa, si, su no tienen palabra -> fuera (sapo/sumo quitados; silla tiene LL, letra aparte).
export default {
  id: "s",
  letter: "S",
  short: "La S",
  character: "La señora S 🐍",
  color: "from-rose-300 to-pink-400",
  emoji: "🐍",
  syllables: ["se", "so"],
  invSyl: ["as", "es", "is", "os", "us"],
  sylWords: [
    { w: "seso", e: "🧠", syl: "se" },
    { w: "sosa", e: "🤪", syl: "so" },
    { w: "sopa", e: "🍲", syl: "so" },
  ],
  words: [
    { w: "sosa", e: "🤪" },
    { w: "seso", e: "🧠" },
    { w: "sopa", e: "🍲" },
    { w: "peso", e: "⚖️" },
    { w: "pesa", e: "🏋️" },
    { w: "mesa", e: "🪑" },
    { w: "suelo", e: "🟫" },
    { w: "espuma", e: "🫧" },
  ],
  sentences: {
    short: [
      { text: "La osa pesa", emoji: "🐻" },
      { text: "Amo la sopa", emoji: "🍲" },
      { text: "Lola lee sola", emoji: "📖" },
      { text: "Pepe suma seis", emoji: "6️⃣" },
      { text: "Papa se asoma", emoji: "👀" },
    ],
    long: [
      { text: "La osa pisa el suelo", emoji: "🐻" },
      { text: "Lola puso sal a la sopa", emoji: "🧂" },
    ],
  },
};
