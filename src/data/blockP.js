// Bloque P: el panadero. Palabras solo con P + vocales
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
    { w: "papá", e: "👨", syl: "pa" },
    { w: "pepe", e: "👱", syl: "pe" },
    { w: "pipa", e: "🌰", syl: "pi" },
    { w: "pupa", e: "🤕", syl: "pu" },
    { w: "poma", e: "🍎", syl: "po" },
  ],
  words: [
    { w: "papá", e: "👨" },
    { w: "pepe", e: "👱" },
    { w: "pipa", e: "🌰" },
    { w: "pupa", e: "🤕" },
    { w: "pipí", e: "💧" },
    { w: "papa", e: "🥔" },
    { w: "poma", e: "🍎" },
  ],
  sentences: {
    short: [
      { text: "papá papa", emoji: "🍞" },
      { text: "pepe pipa", emoji: "🌰" },
      { text: "pupa pupa", emoji: "🤕" },
    ],
    long: [
      { text: "papá apapa a pepe", emoji: "🎁" },
      { text: "pepe papa pipa, papá papa", emoji: "🍽️" },
    ],
  },
};
