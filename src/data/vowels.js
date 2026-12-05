// Bloque de vocales: la familia real del país de las letras
export const VOWELS = ["a", "e", "i", "o", "u"];

// Palabras con vocal inicial, para "¿con qué vocal empieza?"
export const VOWEL_WORDS = [
  { w: "avión", e: "✈️", v: "a" },
  { w: "abeja", e: "🐝", v: "a" },
  { w: "elefante", e: "🐘", v: "e" },
  { w: "estrella", e: "⭐", v: "e" },
  { w: "iglú", e: "🧊", v: "i" },
  { w: "isla", e: "🏝️", v: "i" },
  { w: "oso", e: "🐻", v: "o" },
  { w: "ojo", e: "👁️", v: "o" },
  { w: "uvas", e: "🍇", v: "u" },
  { w: "uña", e: "💅", v: "u" },
];

export const BLOCK_VOWELS = {
  id: "vocales",
  letter: "Vocales",
  short: "Vocales",
  character: "La familia real 👑",
  color: "from-amber-300 to-orange-400",
  emoji: "👑",
  vowelsOnly: true,
};
