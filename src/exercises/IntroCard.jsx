import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";
import { VOWELS } from "../data/index.js";

export default function IntroCard({ block, onDone }) {
  const [touched, setTouched] = useState([]);
  const items = block.vowelsOnly ? VOWELS : block.syllables;
  const allTouched = touched.length === items.length;
  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="text-6xl">{block.emoji}</div>
      <div className="text-center">
        <div className="text-4xl font-black text-purple-800 uppercase tracking-wider">
          {block.vowelsOnly ? "a e i o u" : block.letter}
        </div>
        <div className="font-bold text-gray-500">{block.character}</div>
      </div>
      <div className="flex items-center gap-3">
        <SpeakerButton
          onClick={() => speak(block.vowelsOnly ? "a e i o u" : block.letter)}
        />
        <p className="font-black text-purple-700 text-center">
          Toca cada una y escúchala 👂
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((s) => (
          <BigButton
            key={s}
            onClick={() => {
              speak(s);
              if (!touched.includes(s)) setTouched([...touched, s]);
            }}
            className={
              "w-16 h-16 text-3xl lowercase shadow border-4 " +
              (touched.includes(s)
                ? "border-green-400 bg-green-100 text-green-700"
                : "border-yellow-300 bg-white text-purple-800")
            }
          >
            {s}
          </BigButton>
        ))}
      </div>
      {allTouched && (
        <BigButton
          onClick={onDone}
          className="mt-2 px-8 py-3 bg-green-500 text-white shadow-lg text-xl"
        >
          ¡Listo! ✅
        </BigButton>
      )}
    </div>
  );
}

// Escuchar y elegir
