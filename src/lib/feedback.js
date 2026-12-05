// Feedback táctil centralizado
export function buzz(ms = 100) {
  try {
    if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(ms);
  } catch (e) {}
}
