// Ajustes centralizados de accesibilidad y dificultad (issue #14).
// Antes estaban hardcodeados en TraceLetter.jsx y speech.js.
export const CONFIG = {
  trace: {
    size: 600, // lienzo interno de dibujo (px)
    grid: 40, // rejilla para medir la cobertura del trazado
    brushWidth: 34, // grosor del pincel
    coverageThreshold: 0.6, // cobertura mínima (60%) para validar el trazado
  },
  speech: {
    lang: "es-ES",
    rate: 0.85, // velocidad de voz: más lento para aprender a leer
  },
};

export default CONFIG;
