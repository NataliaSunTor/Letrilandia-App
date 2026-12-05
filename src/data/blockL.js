// Bloque L: palabras y frases de Natalia (P + L + vocales)
export default {
  id: "l",
  letter: "L",
  short: "La L",
  character: "El lechero L 🥛",
  color: "from-emerald-300 to-green-400",
  emoji: "🥛",
  syllables: ["la", "le", "li", "lo", "lu"],
  invSyl: ["al", "el", "il", "ol", "ul"],
  sylWords: [
    { w: "lago", e: "🏞️", syl: "la" }, // TEMP(natalia): palabra con "la" pendiente
    { w: "león", e: "🦁", syl: "le" }, // TEMP(natalia): palabra con "le" pendiente
    { w: "lila", e: "🌸", syl: "li" },
    { w: "lola", e: "👧", syl: "lo" },
    { w: "lupa", e: "🔍", syl: "lu" },
  ],
  words: [
    { w: "ola", e: "🌊" },
    { w: "lila", e: "🌸" },
    { w: "lola", e: "👧" },
    { w: "lupa", e: "🔍" },
    { w: "pila", e: "🔋" },
    { w: "piel", e: "🖐️" },
    { w: "pelo", e: "💇" },
    { w: "aula", e: "🏫" },
    { w: "ala", e: "🪽" },
    { w: "pulpo", e: "🐙" },
    { w: "lago", e: "🏞️" }, // TEMP(natalia)
    { w: "león", e: "🦁" }, // TEMP(natalia)
  ],
  sentences: {
    short: [
      { text: "la ola y la pila", emoji: "🌊" },
      { text: "la lupa de lola", emoji: "🔍" },
      { text: "lola ve el ala", emoji: "🪽" }, // TEMP(natalia): frase corta pendiente
    ],
    long: [
      { text: "Lola olia la lila", emoji: "🌸" },
      { text: "Pepe oía a papa; la mula lamia la miel", emoji: "🍯" },
    ],
  },
};
