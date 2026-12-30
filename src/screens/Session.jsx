import React, { useState, useEffect, useCallback, useRef } from "react";
import BigButton from "../ui/BigButton.jsx";
import { EXERCISES } from "../exercises/registry.js";
import { makeExercises } from "../engine/blocks.js";
import { speak } from "../lib/speech.js";
import { statsBegin, statsRecord } from "../lib/stats.js";
import { setFailListener } from "../lib/feedback.js";

export default function Session({ block, level, profileName, onWin, onExit }) {
  const [exercises] = useState(() => makeExercises(block, level));
  const [exIdx, setExIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [round, setRound] = useState(0); // vuelta del nivel tras reinicio por fallos
  const [restartMsg, setRestartMsg] = useState(false);
  const failsRef = useRef(0);

  // Límite de fallos (#50): a los 3 fallos se vuelve al inicio del nivel.
  // round cambia la key de los ejercicios para que se remonten limpios.
  useEffect(() => {
    setFailListener(() => {
      failsRef.current += 1;
      if (failsRef.current >= 3) {
        failsRef.current = 0;
        setExIdx(0);
        setRound((r) => r + 1);
        setRestartMsg(true);
        speak("¡Volvemos a empezar! Tú puedes 💪");
        setTimeout(() => setRestartMsg(false), 2600);
      }
    });
    return () => setFailListener(null);
  }, []);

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

  if (celebrate) {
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
              <Ex key={round + "-" + exIdx} block={block} {...ex} onDone={next} />
            ) : null;
          })()}
        </div>
        {restartMsg && (
          <p className="text-center text-sm font-black text-purple-700 mt-3">
            3 fallos: volvemos a empezar el nivel 💪
          </p>
        )}
        <p className="text-center text-xs text-gray-400 font-bold mt-3">
          Ejercicio {exIdx + 1} de {exercises.length}
        </p>
      </div>
    </div>
  );
}
