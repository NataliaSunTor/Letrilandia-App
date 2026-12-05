import React from "react";
import BigButton from "../ui/BigButton.jsx";
import { BLOCKS, N_LEVELS } from "../data/index.js";

export default function Home({ onStart, onGallery, stars, getBlockDone }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-purple-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-center text-3xl font-black text-purple-800 mt-2">
          Letrilandia de Gabi 🏰
        </h1>
        <p className="text-center text-gray-500 font-bold mb-1">
          ¡{N_LEVELS} niveles por letra!
        </p>
        <div className="text-center mb-4 text-yellow-500 text-xl font-black">
          ⭐ {stars}
        </div>
        <div className="space-y-3">
          {BLOCKS.map((b) => {
            const done = getBlockDone(b.id);
            return (
              <BigButton
                key={b.id}
                onClick={() => onStart(b)}
                className={
                  "w-full text-left p-4 shadow-lg text-white bg-gradient-to-r " +
                  b.color +
                  " flex items-center gap-4"
                }
              >
                <div className="text-4xl bg-white/30 rounded-2xl w-16 h-16 flex items-center justify-center font-black">
                  {b.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-2xl font-black tracking-wider uppercase">
                    {b.short}
                  </div>
                  <div className="text-sm font-bold opacity-90">
                    {b.character}
                  </div>
                  <div className="text-xs font-bold mt-1 opacity-90">
                    {done}/{N_LEVELS} niveles ✅
                  </div>
                </div>
                <div className="text-3xl">▶️</div>
              </BigButton>
            );
          })}
        </div>
        <BigButton
          onClick={onGallery}
          className="mt-4 w-full p-3 bg-white shadow text-purple-700 flex items-center justify-center gap-2"
        >
          🖼️ Ver todas las palabras
        </BigButton>
      </div>
    </div>
  );
}
