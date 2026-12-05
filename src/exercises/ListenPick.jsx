import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function ListenPick({ target, options, prompt, big, onDone }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    speak(target);
  }, [target]);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex items-center gap-3">
        <SpeakerButton onClick={() => speak(target)} />
        <span className="font-black text-purple-800 text-lg">{prompt}</span>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {options.map((o) => (
          <BigButton
            key={o}
            onClick={() => {
              if (done) return;
              speak(o);
              if (o === target) {
                setDone(true);
                setTimeout(onDone, 600);
              } else buzz();
            }}
            className={
              (big ? "w-24 h-24 text-5xl " : "w-28 h-20 text-3xl ") +
              "shadow-lg border-4 lowercase " +
              (done && o === target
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

// Leer palabra y elegir pictograma
