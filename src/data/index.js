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

// Niveles por bloque (camino estilo Candy Crush: del 1 arriba a la meta abajo)
export const N_LEVELS = 20;

// Orden de Letrilandia: de lo más simple a lo más complejo
export const BLOCKS = [BLOCK_VOWELS, blockP, blockL, blockM, blockS, blockN, blockEnye, blockT, blockD];

// Regla de Natalia: una sílaba que no existe en ninguna palabra no se muestra
// (p. ej. ÑI no existe): se filtra automáticamente en todos los bloques.
for (const b of BLOCKS) {
  if (!b.vowelsOnly && Array.isArray(b.syllables)) {
    const conPalabra = new Set((b.sylWords || []).map((w) => w.syl));
    b.syllables = b.syllables.filter((s) => conPalabra.has(s));
  }
}

// Validación en desarrollo: avisa por consola si un bloque no cumple el esquema
export function validateBlocks(blocks = BLOCKS) {
  const problems = [];
  // Regla de Natalia: en cada bloque solo pueden aparecer letras ya vistas
  // (LL cuenta como letra aparte; la "y" solo se permite como conjunción)
  const seen = new Set(VOWELS.map((v) => v.toLowerCase()));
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
      const allowed = new Set([...seen, b.letter.toLowerCase()]);
      const checkText = (text, where) => {
        // normaliza: minúsculas, sin acentos (á->a, í->i...) pero conservando la ñ
        const letters = String(text)
          .toLowerCase()
          .replace(/ñ/g, "\u00B1")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\u00B1/g, "ñ")
          .replace(/[^a-zñ]/g, "");
        for (let i = 0; i < letters.length; i++) {
          const ch = letters[i];
          if (ch === "y") continue; // conjunción "y" en las frases
          if (ch === "l" && letters[i + 1] === "l" && !allowed.has("ll")) {
            problems.push(`${b.id}: '${text}' usa LL antes de tiempo (${where})`);
            return;
          }
          if (!allowed.has(ch)) {
            problems.push(`${b.id}: '${text}' usa la letra '${ch}' aún no vista (${where})`);
            return;
          }
        }
      };
      (b.syllables || []).forEach((s) => checkText(s, "syllables"));
      (b.invSyl || []).forEach((s) => checkText(s, "invSyl"));
      (b.words || []).forEach((w) => checkText(w.w, "words"));
      (b.sylWords || []).forEach((w) => checkText(w.w, "sylWords"));
      (b.sentences?.short || []).forEach((s) => checkText(s.text, "short"));
      (b.sentences?.long || []).forEach((s) => checkText(s.text, "long"));
      for (const ch of allowed) seen.add(ch);
    }
  }
  if (problems.length && typeof console !== "undefined") {
    console.warn("[letrilandia] Problemas en bloques de datos:\n" + problems.join("\n"));
  }
  return problems;
}
