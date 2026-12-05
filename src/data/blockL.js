// Bloque L: palabras y frases de Natalia. Solo letras vistas: P + L (sin LL) + vocales.
// Regla de Natalia: la, le no tienen palabra -> fuera. "ll" es letra aparte (no hay pollo/silla/llave).
export default {
  id: "l",
  letter: "L",
  short: "La L",
  character: "El lechero L 🥛",
  color: "from-emerald-300 to-green-400",
  emoji: "🥛",
  syllables: ["li", "lo", "lu"],
  invSyl: ["al", "el", "il", "ol", "ul"],
  sylWords: [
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
  ],
  sentences: {
    short: [
      { text: "la ola y la pila", emoji: "🌊" },
      // TEMP(natalia): "la lupa de lola" -> "de" tiene D aún no vista; adaptada:
      { text: "la lupa y lola", emoji: "🔍" },
      { text: "lola oye el ala", emoji: "🪽" }, // TEMP(natalia): 3ª frase corta pendiente
    ],
    long: [
      { text: "Lola olia la lila", emoji: "🌸" },
      // TEMP(natalia): la original decía "la mula lamia la miel" (M aún no vista en L);
      // adaptada solo con letras de P+L+vocales:
      { text: "Pepe oía a papa; lola oye la lupa", emoji: "🔍" },
    ],
  },
};
