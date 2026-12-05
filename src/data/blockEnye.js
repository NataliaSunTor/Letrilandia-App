// Bloque Ñ (enye): palabras y frases de Natalia (P + L + M + S + N + Ñ + vocales)
// TEMP(natalia): de "ña ñe ñi ño ñu" solo hay palabras con ña, ñe y ño;
// ñi y ñu no existen en palabras reales, así que el bloque se queda en 3 sílabas.
export default {
  id: "enye",
  letter: "Ñ",
  short: "La Ñ",
  character: "El ñoño Ñ 🐭",
  color: "from-teal-300 to-cyan-400",
  emoji: "🐭",
  syllables: ["ña", "ñe", "ño"],
  invSyl: [], // TEMP(natalia): dijiste "no hay" sílabas inversas de Ñ
  sylWords: [
    { w: "niña", e: "👧", syl: "ña" },
    { w: "piña", e: "🍍", syl: "ña" },
    { w: "españa", e: "🇪🇸", syl: "ña" },
    { w: "uña", e: "💅", syl: "ña" },
    { w: "muñeco", e: "🧸", syl: "ñe" },
    { w: "niño", e: "👦", syl: "ño" },
    { w: "sueño", e: "💤", syl: "ño" },
  ],
  words: [
    { w: "piña", e: "🍍" },
    { w: "niño", e: "👦" },
    { w: "niña", e: "👧" },
    { w: "españa", e: "🇪🇸" },
    { w: "muñeco", e: "🧸" },
    { w: "uña", e: "💅" },
    { w: "sueño", e: "💤" },
    { w: "pañuelo", e: "🧣" },
  ],
  sentences: {
    short: [
      { text: "El niño sueña", emoji: "💤" },
      { text: "Lola usa un pañuelo", emoji: "🧣" },
      { text: "la niña y la piña", emoji: "🍍" }, // TEMP(natalia): frase corta pendiente
    ],
    long: [
      { text: "Esas piñas no son mias", emoji: "🍍" },
      { text: "Mañana es Lunes", emoji: "📅" },
      { text: "La seño me enseña sumas", emoji: "➕" },
      { text: "Mama se peina la melena", emoji: "💇" },
    ],
  },
};
