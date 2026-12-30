import React from "react";
import BigButton from "../ui/BigButton.jsx";
import { BLOCKS } from "../data/index.js";
import { speak } from "../lib/speech.js";

// Galería de palabras SIN pictogramas (#51): solo texto, se oye al tocar
export default function Gallery({ onBack }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-100 to-pink-100 p-6">
      <div className="max-w-md mx-auto">
        <BigButton
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-white shadow text-purple-700"
        >
          ⬅️ Volver
        </BigButton>
        <h2 className="text-2xl font-black text-purple-800 mb-4">
          📖 Todas las palabras
        </h2>
        {BLOCKS.filter((b) => b.words).map((b) => (
          <div key={b.id} className="mb-6">
            <div
              className={
                "inline-block px-3 py-1 rounded-full text-white font-black bg-gradient-to-r " +
                b.color
              }
            >
              Letra {b.letter}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {b.words.map((wd) => (
                <BigButton
                  key={wd.w}
                  onClick={() => speak(wd.w)}
                  className="bg-white shadow-md p-3 flex items-center justify-center"
                >
                  <div className="font-black text-lg text-gray-800 lowercase">
                    {wd.w}
                  </div>
                </BigButton>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
