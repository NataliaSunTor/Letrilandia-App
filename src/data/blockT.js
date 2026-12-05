// Bloque T: el sombrero. Palabras con P + L + M + S + N + Ñ + T + vocales
export default {
  id: "t",
  letter: "T",
  short: "La T",
  character: "El sombrero T 🎩",
  color: "from-indigo-300 to-violet-400",
  emoji: "🎩",
  syllables: ["ta", "te", "ti", "to", "tu"],
  invSyl: ["at", "et", "it", "ot", "ut"],
  sylWords: [
    { w: "tapa", e: "🧢", syl: "ta" },
    { w: "tela", e: "🧵", syl: "te" },
    { w: "tito", e: "👨", syl: "ti" },
    { w: "toga", e: "👘", syl: "to" },
    { w: "tubo", e: "🧪", syl: "tu" },
  ],
  words: [
    { w: "tapa", e: "🧢" },
    { w: "tito", e: "👨" },
    { w: "toga", e: "👘" },
    { w: "tubo", e: "🧪" },
    { w: "tela", e: "🧵" },
    { w: "pato", e: "🦆" },
    { w: "mata", e: "🌿" },
    { w: "mesita", e: "🪑" },
  ],
  sentences: {
    short: [
      { text: "el pato", emoji: "🦆" },
      { text: "tito tapa", emoji: "🧢" },
      { text: "la mesa", emoji: "🪑" },
    ],
    long: [
      { text: "el pato y la pata, tito y nato", emoji: "🦆" },
      { text: "tito come sopa y tapa la mesa", emoji: "🍽️" },
    ],
  },
};
