import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function FillBlank({ word, emoji, missing, options, onDone }) {
  const [done, setDone] = useState(false);
  const correct = word[missing];
  useEffect(() => {
    speak("¿Qué letra falta en " + word + "?");
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex items-center gap-3">
        <SpeakerButton
          onClick={() => speak("¿Qué letra falta en " + word + "?")}
        />
        <span className="font-black text-purple-800 text-lg">
          ¿Qué letra falta? 🕳️
        </span>
      </div>
      <div className="text-6xl">{emoji}</div>
      <div className="flex gap-1 items-center">
        {word.split("").map((l, i) => (
          <div
            key={i}
            className={
              i === missing
                ? "w-12 h-14 rounded-xl border-4 border-dashed border-purple-400 bg-white/60 flex items-center justify-center text-3xl font-black text-green-600"
                : "text-4xl font-black text-purple-800 lowercase"
            }
          >
            {i === missing ? (done ? correct : "?") : l}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {options.map((o) => (
          <BigButton
            key={o}
            onClick={() => {
              if (done) return;
              speak(o);
              if (o === correct) {
                setDone(true);
                speak(word);
                setTimeout(onDone, 900);
              } else buzz();
            }}
            className={
              "w-16 h-16 text-4xl shadow-lg border-4 " +
              (done && o === correct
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

// Trazar letra o sílaba con el dedo
