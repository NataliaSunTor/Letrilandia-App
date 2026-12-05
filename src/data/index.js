// Punto de entrada de datos: añadir una letra nueva = crear blockX.js y añadirlo aquí
import { VOWELS, VOWEL_WORDS, BLOCK_VOWELS } from "./vowels.js";
import blockP from "./blockP.js";
import blockL from "./blockL.js";
import blockM from "./blockM.js";
import blockS from "./blockS.js";
import blockN from "./blockN.js";
import blockEnye from "./blockEnye.js";
import blockT from "./blockT.js";
import blockD from "./blockD.js";

export { VOWELS, VOWEL_WORDS };

// Niveles por bloque (camino estilo Candy Crush, de abajo arriba)
export const N_LEVELS = 20;

// Orden de Letrilandia: de lo más simple a lo más complejo
export const BLOCKS = [BLOCK_VOWELS, blockP, blockL, blockM, blockS, blockN, blockEnye, blockT, blockD];

// Validación en desarrollo: avisa por consola si un bloque no cumple el esquema
export function validateBlocks(blocks = BLOCKS) {
  const problems = [];
  for (const b of blocks) {
    if (!b.id || !b.letter || !b.emoji) problems.push(`${b.id}: falta id/letter/emoji`);
    if (!b.vowelsOnly) {
      if (!Array.isArray(b.syllables) || b.syllables.length === 0)
        problems.push(`${b.id}: faltan syllables`);
      if (!Array.isArray(b.words) || b.words.length === 0)
        problems.push(`${b.id}: faltan words`);
      if (!b.sentences?.short?.length || !b.sentences?.long?.length)
        problems.push(`${b.id}: faltan sentences.short/long`);
      for (const s of b.syllables || []) {
        if (!(b.sylWords || []).some((w) => w.syl === s))
          problems.push(`${b.id}: la sílaba ${s} no tiene palabra en sylWords`);
      }
    }
  }
  if (problems.length && typeof console !== "undefined") {
    console.warn("[letrilandia] Problemas en bloques de datos:\n" + problems.join("\n"));
  }
  return problems;
}
