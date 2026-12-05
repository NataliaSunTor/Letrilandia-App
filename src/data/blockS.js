// Bloque S: palabras y frases de Natalia (P + L + M + S + vocales)
export default {
  id: "s",
  letter: "S",
  short: "La S",
  character: "La señora S 🐍",
  color: "from-rose-300 to-pink-400",
  emoji: "🐍",
  syllables: ["sa", "se", "si", "so", "su"],
  invSyl: ["as", "es", "is", "os", "us"],
  sylWords: [
    { w: "sapo", e: "🐸", syl: "sa" }, // TEMP(natalia): palabra con "sa" pendiente
    { w: "seso", e: "🧠", syl: "se" },
    { w: "silla", e: "🪑", syl: "si" }, // TEMP(natalia): palabra con "si" pendiente
    { w: "sosa", e: "🤪", syl: "so" },
    { w: "sumo", e: "🤼", syl: "su" }, // TEMP(natalia): palabra con "su" pendiente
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
    { w: "sapo", e: "🐸" }, // TEMP(natalia)
    { w: "silla", e: "🪑" }, // TEMP(natalia)
    { w: "sumo", e: "🤼" }, // TEMP(natalia)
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
