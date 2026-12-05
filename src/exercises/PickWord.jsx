import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function PickWord({ word, emoji, options, onDone }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    speak(word);
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex items-center gap-3">
        <SpeakerButton onClick={() => speak(word)} />
        <span className="font-black text-purple-800 text-lg">
          Escucha y toca la palabra 👂
        </span>
      </div>
      <div className="text-7xl">{emoji}</div>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {options.map((o) => (
          <BigButton
            key={o}
            onClick={() => {
              if (done) return;
              speak(o);
              if (o === word) {
                setDone(true);
                setTimeout(onDone, 600);
              } else buzz();
            }}
            className={
              "px-4 py-3 text-2xl lowercase shadow-lg border-4 " +
              (done && o === word
                ? "border-green-500 bg-green-200 text-green-800"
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

// Construir la palabra
