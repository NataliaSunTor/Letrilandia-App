import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";

// Normaliza lo que dice el reconocimiento de voz para comparar con el objetivo
function normalizeSpeech(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function ReadAloud({ target, kind, emoji, onDone }) {
  const [state, setState] = useState("idle"); // idle | listening | ok | fail
  const recRef = useRef(null);
  const stateRef = useRef("idle");
  stateRef.current = state;
  const supported =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    speak("Lee en voz alta: " + target);
  }, [target]);

  const check = (saidRaw) => {
    const said = normalizeSpeech(saidRaw);
    const t = normalizeSpeech(target);
    const ok =
      said === t ||
      said.replace(/ /g, "") === t.replace(/ /g, "") ||
      (t.length > 2 && said.replace(/ /g, "").includes(t.replace(/ /g, "")));
    if (ok) {
      setState("ok");
      speak("¡Muy bien!");
      setTimeout(onDone, 1200);
    } else {
      setState("fail");
      speak("¡Casi! Inténtalo otra vez");
      buzz();
      setTimeout(() => setState("idle"), 1800);
    }
  };

  const start = () => {
    if (state !== "idle") return;
    if (!supported) {
      setState("fail");
      speak("Este dispositivo no escucha. Que un adulto valide");
      setTimeout(() => setState("idle"), 2200);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    recRef.current = rec;
    rec.lang = "es-ES";
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    rec.onresult = (e) => {
      const said = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      check(said);
    };
    rec.onerror = () => {
      if (stateRef.current === "listening") setState("idle");
    };
    rec.onend = () => {
      if (stateRef.current === "listening") setState("idle");
    };
    try {
      window.speechSynthesis.cancel();
      rec.start();
      setState("listening");
    } catch (e) { /* sin acceso a storage: se ignora */ }
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <span className="font-black text-purple-800 text-lg text-center">
        📢 ¡Lee en voz alta{kind === "sentence" ? " esta frase" : ""}!
      </span>
      {emoji && <div className="text-5xl">{emoji}</div>}
      <div
        className={
          "px-5 py-3 bg-white shadow-lg border-4 rounded-2xl font-black text-purple-800 lowercase text-center " +
          (kind === "sentence" ? "text-2xl" : "text-5xl") +
          " " +
          (state === "ok" ? "border-green-500 bg-green-100" : "border-yellow-300")
        }
      >
        {target}
      </div>
      <div className="flex items-center gap-3">
        <BigButton
          onClick={() => speak(target)}
          className="px-5 py-2 bg-white shadow text-gray-600 text-sm"
        >
          🔊 Oírlo
        </BigButton>
        <BigButton
          onClick={start}
          disabled={state !== "idle"}
          className={
            "w-20 h-20 rounded-full shadow-lg border-4 text-3xl flex items-center justify-center " +
            (state === "ok"
              ? "bg-green-400 border-green-600 text-white"
              : state === "listening"
              ? "bg-red-400 border-red-600 text-white animate-pulse-slow"
              : "bg-white border-purple-400")
          }
        >
          {state === "ok" ? "✅" : state === "listening" ? "🎤" : "🎙️"}
        </BigButton>
      </div>
      {state === "listening" && (
        <p className="font-bold text-red-500 animate-pulse-slow text-sm">
          ¡Te estoy escuchando! Léelo fuerte y claro
        </p>
      )}
      {state === "fail" && !supported && (
        <p className="font-bold text-gray-500 text-sm text-center">
          Sin micrófono en este dispositivo
        </p>
      )}
      <BigButton
        onClick={onDone}
        className="px-4 py-1 bg-white/70 shadow text-gray-500 text-xs"
      >
        ✅ Validar (adulto)
      </BigButton>
    </div>
  );
}
