// Bloque M: palabras y frases de Natalia (P + L + M + vocales)
export default {
  id: "m",
  letter: "M",
  short: "La M",
  character: "La señora de la montaña M ⛰️",
  color: "from-fuchsia-300 to-purple-400",
  emoji: "⛰️",
  syllables: ["ma", "me", "mi", "mo", "mu"],
  invSyl: ["am", "em", "im", "om", "um"],
  sylWords: [
    { w: "mama", e: "👩", syl: "ma" },
    { w: "mesa", e: "🪑", syl: "me" }, // TEMP(natalia): palabra con "me" pendiente
    { w: "mima", e: "🤲", syl: "mi" },
    { w: "momia", e: "🧟", syl: "mo" },
    { w: "mula", e: "🫏", syl: "mu" }, // TEMP(natalia): palabra con "mu" pendiente
  ],
  words: [
    { w: "mama", e: "👩" },
    { w: "mima", e: "🤲" },
    { w: "puma", e: "🐆" },
    { w: "amapola", e: "🌺" },
    { w: "momia", e: "🧟" },
    { w: "miel", e: "🍯" },
    { w: "ama", e: "❤️" },
    { w: "muela", e: "🦷" },
    { w: "pamela", e: "👧" },
    { w: "paloma", e: "🕊️" },
    { w: "mesa", e: "🪑" }, // TEMP(natalia)
    { w: "mula", e: "🫏" }, // TEMP(natalia)
  ],
  sentences: {
    short: [
      { text: "Lola ama a la amapola", emoji: "🌺" },
      { text: "Pepe mima a Lola", emoji: "🤲" },
      { text: "Limpia la mopa", emoji: "🧹" },
    ],
    long: [
      { text: "Mi mama me ama y mi papa me mima", emoji: "❤️" },
      { text: "el puma oia a la mula", emoji: "🐆" },
    ],
  },
};
