// Bloque P: palabras y frases de Natalia
export default {
  id: "p",
  letter: "P",
  short: "La P",
  character: "El panadero P 🍞",
  color: "from-sky-300 to-blue-400",
  emoji: "🍞",
  syllables: ["pa", "pe", "pi", "po", "pu"],
  invSyl: ["ap", "ep", "ip", "op", "up"],
  sylWords: [
    { w: "papa", e: "👨", syl: "pa" },
    { w: "pepe", e: "👦", syl: "pe" },
    { w: "pipi", e: "💧", syl: "pi" },
    { w: "pozo", e: "🕳️", syl: "po" }, // TEMP(natalia): palabra con "po" pendiente
    { w: "puño", e: "✊", syl: "pu" }, // TEMP(natalia): palabra con "pu" pendiente
  ],
  words: [
    { w: "papa", e: "👨" },
    { w: "pepe", e: "👦" },
    { w: "pipi", e: "💧" },
    { w: "aupa", e: "🤲" },
    { w: "pie", e: "🦶" },
    { w: "pozo", e: "🕳️" }, // TEMP(natalia)
    { w: "puño", e: "✊" }, // TEMP(natalia)
  ],
  sentences: {
    // TEMP(natalia): no enviaste frases de P; compuestas con tus palabras
    short: [
      { text: "papa y pepe", emoji: "👨" },
      { text: "pepe ve a papa", emoji: "👦" },
      { text: "aupa, papa", emoji: "🤲" },
    ],
    long: [
      { text: "papa, pepe y pipi", emoji: "👨" },
      { text: "aupa, papa y pepe", emoji: "🤲" },
    ],
  },
};
