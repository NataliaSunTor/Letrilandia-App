// Bloque M: palabras y frases de Natalia. Solo letras vistas: P + L + M + vocales.
// Regla de Natalia: me, mu no tienen palabra -> fuera (mesa/mula quitadas: mesa tiene S, aún no vista).
export default {
  id: "m",
  letter: "M",
  short: "La M",
  character: "La señora de la montaña M ⛰️",
  color: "from-fuchsia-300 to-purple-400",
  emoji: "⛰️",
  syllables: ["ma", "mi", "mo"],
  invSyl: ["am", "em", "im", "om", "um"],
  sylWords: [
    { w: "mama", e: "👩", syl: "ma" },
    { w: "mima", e: "🤲", syl: "mi" },
    { w: "momia", e: "🧟", syl: "mo" },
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
