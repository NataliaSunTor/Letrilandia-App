import React, { useState, useEffect, useRef } from "react";
import { speak } from "../lib/speech.js";
import BigButton from "../ui/BigButton.jsx";

// Normaliza lo que dice el reconocimiento de voz para comparar por palabras
function normalizeSpeech(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zñ\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Leer en voz alta SIN escuchar la palabra/frase: el niño lee y el móvil
// verifica palabra por palabra (más sencillo para los peques): cada palabra
// que dice bien se marca en verde y ya no se pierde aunque haya fallos.
export default function ReadAloud({ target, kind, emoji, onDone }) {
  const words = normalizeSpeech(target).split(" ").filter(Boolean);
  const [matched, setMatched] = useState(() => new Set());
  const [listening, setListening] = useState(false);
  const [ok, setOk] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const recRef = useRef(null);
  const matchedRef = useRef(new Set());
  const listeningRef = useRef(false);
  const okRef = useRef(false);
  const supported =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    // Solo se oye la instrucción, NUNCA la palabra ni la frase objetivo
    speak("¡Lee en voz alta!");
  }, []);

  const finish = () => {
    okRef.current = true;
    setOk(true);
    setListening(false);
    listeningRef.current = false;
    speak("¡Muy bien!");
    setTimeout(onDone, 1200);
  };

  const check = (saidRaw) => {
    const said = normalizeSpeech(saidRaw);
    if (!said) return;
    const saidWords = said.split(" ");
    const next = new Set(matchedRef.current);
    let nuevo = false;
    for (const w of words) {
      if (!next.has(w) && (saidWords.includes(w) || said.includes(w))) {
        next.add(w);
        nuevo = true;
      }
    }
    // acierto directo si lo dijo todo de carrerilla
    const t = normalizeSpeech(target);
    if (said === t || said.replace(/ /g, "") === t.replace(/ /g, "")) {
      words.forEach((w) => next.add(w));
      nuevo = true;
    }
    matchedRef.current = next;
    setMatched(next);
    if (next.size >= words.length) {
      if (!okRef.current) finish();
    } else if (nuevo) {
      speak("¡Bien!");
    }
  };

  const stopRec = () => {
    listeningRef.current = false;
    setListening(false);
    try {
      recRef.current && recRef.current.stop();
    } catch (e) { /* ya parado */ }
  };

  const start = () => {
    if (ok) return;
    if (listening) {
      stopRec();
      return;
    }
    if (!supported) {
      setUnsupported(true);
      speak("Este dispositivo no escucha. Que un adulto valide");
      setTimeout(() => setUnsupported(false), 2200);
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    recRef.current = rec;
    rec.lang = "es-ES";
    rec.interimResults = true; // parcial por palabra: más rápido para los niños
    rec.maxAlternatives = 3;
    rec.onresult = (e) => {
      const said = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join(" ");
      check(said);
    };
    rec.onerror = () => {};
    rec.onend = () => {
      // si sigue escuchando y aún no está todo, reintenta solo (puede ir palabra a palabra)
      if (listeningRef.current && !okRef.current) {
        try {
          rec.start();
        } catch (e) { /* ya parado */ }
      }
    };
    try {
      window.speechSynthesis.cancel();
      rec.start();
      listeningRef.current = true;
      setListening(true);
    } catch (e) { /* sin micro: se usa el botón de adulto */ }
  };

  const single = words.length <= 1;

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <span className="font-black text-purple-800 text-lg text-center">
        📢 ¡Lee en voz alta{kind === "sentence" ? " esta frase" : ""}! (sin oírla)
      </span>
      {emoji && <div className="text-5xl">{emoji}</div>}
      <div
        className={
          "px-5 py-3 bg-white shadow-lg border-4 rounded-2xl font-black text-purple-800 lowercase text-center " +
          (single ? "text-5xl " : "text-2xl ") +
          (ok ? "border-green-500 bg-green-100" : "border-yellow-300")
        }
      >
        {words.map((w, i) => (
          <span
            key={i}
            className={
              (matched.has(w) || ok ? "text-green-600 line-through" : "") + " "
            }
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
      {!single && (
        <p className="font-bold text-gray-500 text-sm">
          Llevas {matched.size} de {words.length} palabras ✅
        </p>
      )}
      <div className="flex items-center gap-3">
        <BigButton
          onClick={start}
          className={
            "w-20 h-20 rounded-full shadow-lg border-4 text-3xl flex items-center justify-center " +
            (ok
              ? "bg-green-400 border-green-600 text-white"
              : listening
              ? "bg-red-400 border-red-600 text-white animate-pulse-slow"
              : "bg-white border-purple-400")
          }
        >
          {ok ? "✅" : listening ? "⏹️" : "🎙️"}
        </BigButton>
      </div>
      {listening && (
        <p className="font-bold text-red-500 animate-pulse-slow text-sm">
          ¡Te escucho! Ve palabra por palabra 🐢
        </p>
      )}
      {unsupported && (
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
