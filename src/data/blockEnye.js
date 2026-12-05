// Bloque Ñ (enye): palabras y frases de Natalia. Solo letras vistas: P+L+M+S+N+Ñ+vocales.
// Reglas de Natalia: muñeco tiene C (aún no vista) -> fuera, y sin palabra con ñe -> fuera ñe.
// De ña/ñe/ñi/ño/ñu solo hay palabras reales con ña y ño (ñi/ñu no existen).
export default {
  id: "enye",
  letter: "Ñ",
  short: "La Ñ",
  character: "El ñoño Ñ 🐭",
  color: "from-teal-300 to-cyan-400",
  emoji: "🐭",
  syllables: ["ña", "ño"],
  invSyl: [], // TEMP(natalia): dijiste "no hay" sílabas inversas de Ñ
  sylWords: [
    { w: "niña", e: "👧", syl: "ña" },
    { w: "piña", e: "🍍", syl: "ña" },
    { w: "españa", e: "🇪🇸", syl: "ña" },
    { w: "uña", e: "💅", syl: "ña" },
    { w: "niño", e: "👦", syl: "ño" },
    { w: "sueño", e: "💤", syl: "ño" },
  ],
  words: [
    { w: "piña", e: "🍍" },
    { w: "niño", e: "👦" },
    { w: "niña", e: "👧" },
    { w: "españa", e: "🇪🇸" },
    { w: "uña", e: "💅" },
    { w: "sueño", e: "💤" },
    { w: "pañuelo", e: "🧣" },
  ],
  sentences: {
    short: [
      { text: "El niño sueña", emoji: "💤" },
      { text: "Lola usa un pañuelo", emoji: "🧣" },
      { text: "la niña y la piña", emoji: "🍍" }, // TEMP(natalia): 3ª frase corta pendiente
    ],
    long: [
      { text: "Esas piñas no son mias", emoji: "🍍" },
      { text: "Mañana es Lunes", emoji: "📅" },
      { text: "La seño me enseña sumas", emoji: "➕" },
      { text: "Mama se peina la melena", emoji: "💇" },
    ],
  },
};
