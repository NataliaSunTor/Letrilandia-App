// Bloque D. Solo letras vistas: P+L+M+S+N+Ñ+T+D+vocales.
// TEMP(natalia): palabras/frases de D pendientes de enviar; de momento solo las que cumplen
// la regla (doce/duro quitadas: C y R aún no vistas).
export default {
  id: "d",
  letter: "D",
  short: "La D",
  character: "El dedo D 👉",
  color: "from-orange-300 to-amber-400",
  emoji: "👉",
  syllables: ["da", "de", "di"],
  invSyl: ["ad", "ed", "id", "od", "ud"],
  sylWords: [
    { w: "dado", e: "🎲", syl: "da" },
    { w: "dedo", e: "👉", syl: "de" },
    { w: "día", e: "📅", syl: "di" },
  ],
  words: [
    { w: "dedo", e: "👉" },
    { w: "dado", e: "🎲" },
    { w: "día", e: "📅" },
    { w: "lado", e: "↔️" },
    { w: "moda", e: "👗" },
    { w: "nada", e: "🚫" },
  ],
  sentences: {
    short: [
      { text: "el dedo", emoji: "👉" },
      { text: "la moda", emoji: "👗" },
      { text: "nada", emoji: "🚫" },
    ],
    long: [
      { text: "el dedo del dado, la moda de mamá", emoji: "🎲" },
      { text: "nada de eso: dedo, dado y el día", emoji: "📅" },
    ],
  },
};
