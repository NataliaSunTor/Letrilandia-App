import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function FirstSyllable({ word, emoji, syl, options, onDone }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    speak(word);
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <span className="font-black text-purple-800 text-lg">
        ¿Con qué sílaba empieza? 👂
      </span>
      <div className="text-7xl">{emoji}</div>
      <BigButton
        onClick={() => speak(word)}
        className="px-4 py-1 bg-white shadow text-gray-500 text-sm"
      >
        🔊 {word}
      </BigButton>
      <div className="flex flex-wrap justify-center gap-3">
        {options.map((o) => (
          <BigButton
            key={o}
            onClick={() => {
              if (done) return;
              speak(o);
              if (o === syl) {
                setDone(true);
                setTimeout(onDone, 600);
              } else buzz();
            }}
            className={
              "w-20 h-20 text-3xl lowercase shadow-lg border-4 " +
              (done && o === syl
                ? "border-green-500 bg-green-200 text-green-700"
                : "border-white bg-white text-purple-800")
            }
          >
            {o}
          </BigButton>
        ))}
      </div>
    </div>
  );
}

// Pictograma -> vocal inicial (bloque vocales)
