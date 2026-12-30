import React, { useState, useEffect, useCallback, useRef } from "react";
import BigButton from "../ui/BigButton.jsx";
import { EXERCISES } from "../exercises/registry.js";
import { makeExercises } from "../engine/blocks.js";
import { speak } from "../lib/speech.js";
import { statsBegin, statsRecord } from "../lib/stats.js";
import {
  setFailListener,
  MAX_FAILS,
  FAIL_MESSAGE,
  nextFailCount,
  remainingHearts,
} from "../lib/feedback.js";

export default function Session({ block, level, profileName, onWin, onExit }) {
  const [exercises] = useState(() => makeExercises(block, level));
  const [exIdx, setExIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [fails, setFails] = useState(0);
  const [levelFailed, setLevelFailed] = useState(false);
  const failsRef = useRef(0);

  // Límite de fallos (#50): cada fallo desaparece un corazón y al tercero se sale del nivel.
  useEffect(() => {
    setFailListener(() => {
      if (failsRef.current >= MAX_FAILS) return;
      const nextFails = nextFailCount(failsRef.current);
      failsRef.current = nextFails;
      setFails(nextFails);
      if (nextFails === MAX_FAILS) {
        setLevelFailed(true);
        speak(`¡${FAIL_MESSAGE}! Salimos del nivel. Lo intentamos otra vez 💪`);
      }
    });
    return () => setFailListener(null);
  }, []);

  // Dejar ver el mensaje y los tres corazones perdidos antes de volver al mapa.
  useEffect(() => {
    if (!levelFailed) return undefined;
    const timer = setTimeout(() => onExit(), 3000);
    return () => clearTimeout(timer);
  }, [levelFailed, onExit]);

  // estadísticas (#12): registrar el ejercicio actual y los aciertos
  useEffect(() => {
    const ex = exercises[exIdx];
    if (ex) statsBegin(block.id, ex.type);
  }, [exIdx, exercises, block.id]);

  const next = useCallback(() => {
    statsRecord(true);
    const isLast = exIdx + 1 >= exercises.length;
    if (isLast) {
      setCelebrate(true);
      speak("¡Muy bien!");
    } else {
      setExIdx((i) => i + 1);
    }
  }, [exIdx, exercises.length]);

  const hearts = remainingHearts(fails);

  if (celebrate && !levelFailed) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-100 to-emerald-200 flex flex-col items-center justify-center p-6 gap-4">
        <div className="text-8xl">🎉</div>
        <h2 className="text-3xl font-black text-green-800 text-center">
          ¡Nivel {level} completado, {profileName || "amigo"}!
        </h2>
        <div className="text-4xl">{"⭐".repeat(Math.min(exercises.length, 6))}</div>
        <div className="flex gap-3 mt-2">
          <BigButton
            onClick={onWin}
            className="px-6 py-3 bg-green-500 shadow text-white"
          >
            ✅ Seguir
          </BigButton>
        </div>
      </div>
    );
  }

  const ex = exercises[exIdx];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-2">
          <BigButton
            onClick={onExit}
            className="px-3 py-1 bg-white shadow text-gray-600 text-sm"
          >
            ⬅️ Salir
          </BigButton>
          <span className="font-black text-purple-700">
            Nivel {level} · {block.emoji}
          </span>
        </div>

        <div
          className="flex items-center justify-center gap-3 mb-4"
          role="status"
          aria-live="polite"
        >
          <span className="text-sm font-black text-purple-700">
            Fallos: {fails}/{MAX_FAILS}
          </span>
          <span
            className="flex gap-1"
            role="img"
            aria-label={`${hearts} corazones restantes`}
          >
            {Array.from({ length: MAX_FAILS }, (_, i) => (
              <span
                key={i}
                aria-hidden="true"
                className={`text-3xl transition-all duration-300 ${
                  i < hearts
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-50"
                }`}
              >
                ❤️
              </span>
            ))}
          </span>
        </div>

        {levelFailed ? (
          <div
            className="bg-white/90 rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center gap-4 text-center"
            role="alert"
          >
            <div className="text-7xl" aria-hidden="true">
              💔
            </div>
            <h2 className="text-3xl font-black text-red-700">
              ¡{FAIL_MESSAGE}!
            </h2>
            <p className="text-xl font-bold text-gray-700">
              Salimos del nivel. Lo intentamos otra vez 💪
            </p>
          </div>
        ) : (
          <>
            <div className="w-full h-3 bg-white/60 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-purple-500 transition-all"
                style={{ width: `${(exIdx / exercises.length) * 100}%` }}
              />
            </div>
            <div className="bg-white/70 backdrop-blur rounded-3xl shadow-xl p-6 flex items-center justify-center">
              {(() => {
                const Ex = EXERCISES[ex.type];
                return Ex ? (
                  <Ex key={exIdx} block={block} {...ex} onDone={next} />
                ) : null;
              })()}
            </div>
            <p className="text-center text-xs text-gray-400 font-bold mt-3">
              Ejercicio {exIdx + 1} de {exercises.length}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
