// Funciones puras para generar opciones de ejercicios (fáciles de probar)

export function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

export function pick(arr, n) {
  return shuffle(arr).slice(0, n);
}

export function distractors(pool, correct, n) {
  return shuffle(pool.filter((x) => x !== correct)).slice(0, n - 1);
}
