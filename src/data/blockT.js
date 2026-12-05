// Bloque T. Solo letras vistas: P+L+M+S+N+Ñ+T+vocales.
// TEMP(natalia): palabras/frases de T pendientes de enviar; de momento solo las que cumplen
// la regla (toga/tubo quitadas: G y B aún no vistas; "come" -> "toma").
export default {
  id: "t",
  letter: "T",
  short: "La T",
  character: "El sombrero T 🎩",
  color: "from-indigo-300 to-violet-400",
  emoji: "🎩",
  syllables: ["ta", "te", "ti"],
  invSyl: ["at", "et", "it", "ot", "ut"],
  sylWords: [
    { w: "tapa", e: "🧢", syl: "ta" },
    { w: "tela", e: "🧵", syl: "te" },
    { w: "tito", e: "👨", syl: "ti" },
  ],
  words: [
    { w: "tapa", e: "🧢" },
    { w: "tito", e: "👨" },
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
      { text: "tito toma sopa y tapa la mesa", emoji: "🍽️" }, // TEMP: era "come" (C aún no vista)
    ],
  },
};
