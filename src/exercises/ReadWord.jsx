import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

export default function ReadWord({ word, emoji, options, onDone }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <span className="font-black text-purple-800 text-lg">
        Lee y toca el dibujo 🧐
      </span>
      <div className="flex items-center gap-3">
        <BigButton
          onClick={() => speak(word)}
          className="px-8 py-4 bg-white shadow-lg border-4 border-yellow-300 text-5xl font-black text-purple-800 tracking-wider lowercase"
        >
          {word}
        </BigButton>
        <SpeakerButton onClick={() => speak(word)} />
      </div>
      <div className="flex justify-center gap-3">
        {options.map((o) => (
          <BigButton
            key={o}
            onClick={() => {
              if (done) return;
              if (o === emoji) {
                setDone(true);
                speak(word);
                setTimeout(onDone, 800);
              } else buzz();
            }}
            className={
              "w-24 h-24 text-5xl shadow-lg border-4 flex items-center justify-center " +
              (done && o === emoji
                ? "border-green-500 bg-green-200"
                : "border-white bg-white")
            }
          >
            {o}
          </BigButton>
        ))}
      </div>
    </div>
  );
}

// Pictograma -> sílaba inicial
