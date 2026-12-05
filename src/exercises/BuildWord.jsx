import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function BuildWord({ word, emoji, onDone }) {
  const [built, setBuilt] = useState([]);
  const [wrong, setWrong] = useState(null);
  const letters = word.split("");
  const [tiles] = useState(() => shuffle(letters.map((_, i) => i)));
  useEffect(() => {
    speak(word);
  }, [word]);
  const tap = (i) => {
    if (built.includes(i)) return;
    if (built.length < letters.length && i === null) return;
    // la siguiente letra correcta es la de posición built.length
    // buscamos qué letra debería ir: el tile i tiene la letra letters[i]
    if (letters[i] === letters[built.length] && !usedPos(built, i)) {
      const nb = [...built, i];
      setBuilt(nb);
      speak(letters[i]);
      if (nb.length === letters.length) {
        setTimeout(() => {
          speak(word);
          onDone();
        }, 700);
      }
    } else {
      setWrong(i);
      buzz();
      setTimeout(() => setWrong(null), 400);
    }
  };
  const usedPos = (b, i) => b.includes(i);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <span className="font-black text-purple-800 text-lg">
        ¡Escribe la palabra! ✍️
      </span>
      <div className="flex items-center gap-3">
        <SpeakerButton onClick={() => speak(word)} />
        <div className="text-6xl">{emoji}</div>
      </div>
      <div className="flex gap-2">
        {letters.map((l, i) => (
          <div
            key={i}
            className={
              "w-12 h-14 rounded-xl border-4 flex items-center justify-center text-3xl font-black lowercase " +
              (built.length > i
                ? "bg-white border-purple-400 text-purple-800"
                : "bg-white/50 border-dashed border-gray-300")
            }
          >
            {built.length > i ? letters[built[i]] : ""}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {tiles.map((i) => (
          <BigButton
            key={i}
            onClick={() => tap(i)}
            className={
              "w-14 h-14 text-3xl lowercase shadow-lg border-4 " +
              (built.includes(i)
                ? "opacity-30 border-gray-200 bg-gray-100 text-gray-400"
                : wrong === i
                ? "border-red-400 bg-red-100 text-red-600 shake"
                : "border-yellow-300 bg-white text-purple-800")
            }
          >
            {letters[i]}
          </BigButton>
        ))}
      </div>
    </div>
  );
}

// ¿Qué letra falta? (hueco en la palabra)
