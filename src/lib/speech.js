// Única vía de audio de la app: síntesis de voz en español
let cachedVoice = null;

function pickVoice() {
  if (cachedVoice) return cachedVoice;
  try {
    const v = window.speechSynthesis
      .getVoices()
      .find((x) => x.lang && x.lang.toLowerCase().startsWith("es"));
    cachedVoice = v || null;
    return cachedVoice;
  } catch (e) {
    return null;
  }
}

// Precargar voces cuando el navegador las termine de cargar
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickVoice();
  };
}

export function speak(text, rate = 0.85) {
  try {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    u.rate = rate;
    const v = pickVoice();
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

export function stopSpeaking() {
  try {
    if (typeof window !== "undefined" && "speechSynthesis" in window)
      window.speechSynthesis.cancel();
  } catch (e) {}
}
