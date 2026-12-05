// Bloque P: palabras y frases de Natalia. Solo letras vistas: P + vocales.
// Regla de Natalia: si una sílaba no tiene palabra, la sílaba no se pone (po, pu fuera).
export default {
  id: "p",
  letter: "P",
  short: "La P",
  character: "El panadero P 🍞",
  color: "from-sky-300 to-blue-400",
  emoji: "🍞",
  syllables: ["pa", "pe", "pi"],
  invSyl: ["ap", "ep", "ip", "op", "up"],
  sylWords: [
    { w: "papa", e: "👨", syl: "pa" },
    { w: "pepe", e: "👦", syl: "pe" },
    { w: "pipi", e: "💧", syl: "pi" },
  ],
  words: [
    { w: "papa", e: "👨" },
    { w: "pepe", e: "👦" },
    { w: "pipi", e: "💧" },
    { w: "aupa", e: "🤲" },
    { w: "pie", e: "🦶" },
  ],
  sentences: {
    // TEMP(natalia): frases de P pendientes; compuestas solo con tus palabras
    short: [
      { text: "papa y pepe", emoji: "👨" },
      { text: "aupa, pepe", emoji: "🤲" },
      { text: "pipi y papa", emoji: "💧" },
    ],
    long: [
      { text: "papa, pepe y pipi", emoji: "👨" },
      { text: "aupa, papa y pepe", emoji: "🤲" },
    ],
  },
};
