import React from "react";
import BigButton from "../ui/BigButton.jsx";
import { BLOCKS, N_LEVELS } from "../data/index.js";

export default function LevelMap({ block, progress, onPlay, onBack }) {
  const done = progress.completed[block.id] || 0;
  return (
    <div
      className={
        "min-h-screen bg-gradient-to-b p-6 " +
        (block.id === "vocales"
          ? "from-amber-100 to-orange-100"
          : "from-indigo-50 to-purple-100")
      }
    >
      <div className="max-w-md mx-auto">
        <BigButton
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-white shadow text-purple-700"
        >
          ⬅️ Volver
        </BigButton>
        <h2 className="text-2xl font-black text-purple-800">
          {block.emoji} {block.character}
        </h2>
        <p className="font-bold text-gray-500 mb-4">
          {done} de {N_LEVELS} niveles completados
        </p>
        {/* Camino estilo Candy Crush: del 1 (abajo) al 20 (arriba, la gran frase) */}
        <div className="relative py-4">
          <div className="absolute left-1/2 top-2 bottom-2 w-2 -translate-x-1/2 rounded-full bg-white/70" />
          <div className="relative flex flex-col items-center gap-3">
            {Array.from({ length: N_LEVELS }, (_, i) => N_LEVELS - i).map(
              (lvl) => {
                const completed = lvl <= done;
                const unlocked = lvl <= done + 1;
                const isFinal = lvl === N_LEVELS;
                // zigzag: el nivel 20 queda centrado arriba y baja serpenteando
                const offset = isFinal
                  ? 0
                  : [56, 96, 56, 0, -56, -96, -56, 0][
                      (N_LEVELS - 1 - lvl) % 8
                    ];
                return (
                  <div
                    key={lvl}
                    className="flex flex-col items-center"
                    style={{ transform: `translateX(${offset}px)` }}
                  >
                    <BigButton
                      disabled={!unlocked}
                      onClick={() => onPlay(block, lvl)}
                      className={
                        (isFinal ? "w-20 h-20 text-3xl " : "w-14 h-14 text-xl ") +
                        "rounded-full shadow-lg border-4 flex flex-col items-center justify-center " +
                        (completed
                          ? "bg-gradient-to-b " +
                            block.color +
                            " border-white text-white"
                          : unlocked
                          ? "bg-white border-yellow-300 text-purple-800 animate-pulse-slow"
                          : "bg-gray-100 border-gray-200 text-gray-300")
                      }
                    >
                      {isFinal ? (
                        <span>{completed ? "👑" : "🏁"}</span>
                      ) : (
                        <>
                          <span>{completed ? "⭐" : unlocked ? "▶️" : "🔒"}</span>
                          <span className="text-xs font-black">{lvl}</span>
                        </>
                      )}
                    </BigButton>
                    {isFinal && (
                      <span className="text-xs font-black text-purple-700 mt-1">
                        La gran frase
                      </span>
                    )}
                    {lvl === 1 && !isFinal && (
                      <span className="text-[10px] font-black text-gray-400 mt-1">
                        empieza aquí 👆
                      </span>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 font-bold mt-6">
          Sube el camino: del 1 (más fácil) al {N_LEVELS} (la gran frase) 💪
        </p>
      </div>
    </div>
  );
}
