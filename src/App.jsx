
import React, { useState, useEffect, useRef, useCallback } from "react";

import { BLOCKS, VOWELS, VOWEL_WORDS, N_LEVELS, validateBlocks } from "./data/index.js";

if (import.meta.env.DEV) validateBlocks();

// ---------- Audio ----------

function speak(text, rate = 0.85) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-ES";
    u.rate = rate;
    const v = window.speechSynthesis
      .getVoices()
      .find((x) => x.lang && x.lang.toLowerCase().startsWith("es"));
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

// ---------- Progreso persistente ----------

const KEY = "letrilandia-gabi-v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { completed: {}, stars: 0 };
}

function saveProgress(p) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch (e) {}
}

// ---------- Utilidades ----------

function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function pick(arr, n) {
  return shuffle(arr).slice(0, n);
}

function distractors(pool, correct, n) {
  return shuffle(pool.filter((x) => x !== correct)).slice(0, n - 1);
}

function buzz() {
  try {
    if (navigator.vibrate) navigator.vibrate(100);
  } catch (e) {}
}

// ---------- Componentes básicos ----------

function BigButton({ onClick, className = "", children, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={
        "select-none active:scale-95 transition-transform rounded-3xl font-extrabold " +
        className
      }
    >
      {children}
    </button>
  );
}

function SpeakerButton({ onClick }) {
  return (
    <BigButton
      onClick={onClick}
      className="bg-white shadow-md border-4 border-yellow-300 w-16 h-16 flex items-center justify-center text-3xl hover:bg-yellow-50"
    >
      🔊
    </BigButton>
  );
}

// ---------- Pantalla: inicio ----------

function Home({ onStart, onGallery, stars, getBlockDone }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-purple-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-center text-3xl font-black text-purple-800 mt-2">
          Letrilandia de Gabi 🏰
        </h1>
        <p className="text-center text-gray-500 font-bold mb-1">
          ¡{N_LEVELS} niveles por letra!
        </p>
        <div className="text-center mb-4 text-yellow-500 text-xl font-black">
          ⭐ {stars}
        </div>
        <div className="space-y-3">
          {BLOCKS.map((b) => {
            const done = getBlockDone(b.id);
            return (
              <BigButton
                key={b.id}
                onClick={() => onStart(b)}
                className={
                  "w-full text-left p-4 shadow-lg text-white bg-gradient-to-r " +
                  b.color +
                  " flex items-center gap-4"
                }
              >
                <div className="text-4xl bg-white/30 rounded-2xl w-16 h-16 flex items-center justify-center font-black">
                  {b.emoji}
                </div>
                <div className="flex-1">
                  <div className="text-2xl font-black tracking-wider uppercase">
                    {b.short}
                  </div>
                  <div className="text-sm font-bold opacity-90">
                    {b.character}
                  </div>
                  <div className="text-xs font-bold mt-1 opacity-90">
                    {done}/{N_LEVELS} niveles ✅
                  </div>
                </div>
                <div className="text-3xl">▶️</div>
              </BigButton>
            );
          })}
        </div>
        <BigButton
          onClick={onGallery}
          className="mt-4 w-full p-3 bg-white shadow text-purple-700 flex items-center justify-center gap-2"
        >
          🖼️ Ver todas las palabras
        </BigButton>
      </div>
    </div>
  );
}

// ---------- Mapa de niveles ----------

function LevelMap({ block, progress, onPlay, onBack }) {
  const done = progress.completed[block.id] || 0;
  return (
    <div
      className={
        "min-h-screen bg-gradient-to-b p-6 " +
        (block.id === "vocales"
          ? "from-amber-100 to-orange-100"
          : "from-indigo-50 to-purple-100")
      }
    >
      <div className="max-w-md mx-auto">
        <BigButton
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-white shadow text-purple-700"
        >
          ⬅️ Volver
        </BigButton>
        <h2 className="text-2xl font-black text-purple-800">
          {block.emoji} {block.character}
        </h2>
        <p className="font-bold text-gray-500 mb-4">
          {done} de {N_LEVELS} niveles completados
        </p>
        {/* Camino estilo Candy Crush: del 1 (abajo) al 20 (arriba, la gran frase) */}
        <div className="relative py-4">
          <div className="absolute left-1/2 top-2 bottom-2 w-2 -translate-x-1/2 rounded-full bg-white/70" />
          <div className="relative flex flex-col items-center gap-3">
            {Array.from({ length: N_LEVELS }, (_, i) => N_LEVELS - i).map(
              (lvl) => {
                const completed = lvl <= done;
                const unlocked = lvl <= done + 1;
                const isFinal = lvl === N_LEVELS;
                // zigzag: el nivel 20 queda centrado arriba y baja serpenteando
                const offset = isFinal
                  ? 0
                  : [56, 96, 56, 0, -56, -96, -56, 0][
                      (N_LEVELS - 1 - lvl) % 8
                    ];
                return (
                  <div
                    key={lvl}
                    className="flex flex-col items-center"
                    style={{ transform: `translateX(${offset}px)` }}
                  >
                    <BigButton
                      disabled={!unlocked}
                      onClick={() => onPlay(block, lvl)}
                      className={
                        (isFinal ? "w-20 h-20 text-3xl " : "w-14 h-14 text-xl ") +
                        "rounded-full shadow-lg border-4 flex flex-col items-center justify-center " +
                        (completed
                          ? "bg-gradient-to-b " +
                            block.color +
                            " border-white text-white"
                          : unlocked
                          ? "bg-white border-yellow-300 text-purple-800 animate-pulse-slow"
                          : "bg-gray-100 border-gray-200 text-gray-300")
                      }
                    >
                      {isFinal ? (
                        <span>{completed ? "👑" : "🏁"}</span>
                      ) : (
                        <>
                          <span>{completed ? "⭐" : unlocked ? "▶️" : "🔒"}</span>
                          <span className="text-xs font-black">{lvl}</span>
                        </>
                      )}
                    </BigButton>
                    {isFinal && (
                      <span className="text-xs font-black text-purple-700 mt-1">
                        La gran frase
                      </span>
                    )}
                    {lvl === 1 && !isFinal && (
                      <span className="text-[10px] font-black text-gray-400 mt-1">
                        empieza aquí 👆
                      </span>
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 font-bold mt-6">
          Sube el camino: del 1 (más fácil) al {N_LEVELS} (la gran frase) 💪
        </p>
      </div>
    </div>
  );
}

// ---------- Galería ----------

function Gallery({ onBack }) {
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
          🖼️ Palabras con pictogramas
        </h2>
        {BLOCKS.filter((b) => b.words).map((b) => (
          <div key={b.id} className="mb-6">
            <div
              className={
                "inline-block px-3 py-1 rounded-full text-white font-black bg-gradient-to-r " +
                b.color
              }
            >
              {b.emoji} Letra {b.letter}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {b.words.map((wd) => (
                <BigButton
                  key={wd.w}
                  onClick={() => speak(wd.w)}
                  className="bg-white shadow-md p-2 flex flex-col items-center"
                >
                  <div className="text-4xl">{wd.e}</div>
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

// ---------- Ejercicios ----------

// Intro: conocer la letra y sus sílabas
function IntroCard({ block, onDone }) {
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
      <p className="font-black text-purple-700 text-center">
        Toca cada una y escúchala 👂
      </p>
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
function ListenPick({ target, options, prompt, big, onDone }) {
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
function ReadWord({ word, emoji, options, onDone }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <span className="font-black text-purple-800 text-lg">
        Lee y toca el dibujo 🧐
      </span>
      <BigButton
        onClick={() => speak(word)}
        className="px-8 py-4 bg-white shadow-lg border-4 border-yellow-300 text-5xl font-black text-purple-800 tracking-wider lowercase"
      >
        {word}
      </BigButton>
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
function FirstSyllable({ word, emoji, syl, options, onDone }) {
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
function FirstVowel({ word, emoji, v, options, onDone }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    speak(word);
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <span className="font-black text-purple-800 text-lg">
        ¿Con qué vocal empieza? 👂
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
              if (o === v) {
                setDone(true);
                setTimeout(onDone, 600);
              } else buzz();
            }}
            className={
              "w-20 h-20 text-4xl shadow-lg border-4 " +
              (done && o === v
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

// Oír palabra y elegir la escrita
function PickWord({ word, emoji, options, onDone }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    speak(word);
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <span className="font-black text-purple-800 text-lg">
        Escucha y toca la palabra 👂
      </span>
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
function BuildWord({ word, emoji, onDone }) {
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
      <div className="text-7xl">{emoji}</div>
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
function FillBlank({ word, emoji, missing, options, onDone }) {
  const [done, setDone] = useState(false);
  const correct = word[missing];
  useEffect(() => {
    speak("¿Qué letra falta en " + word + "?");
  }, [word]);
  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <span className="font-black text-purple-800 text-lg">
        ¿Qué letra falta? 🕳️
      </span>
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
function TraceLetter({ target, onDone }) {
  const canvasRef = useRef(null);
  const glyphRef = useRef(null); // celdas del dibujo objetivo
  const coverRef = useRef(null); // celdas ya tapadas
  const drawing = useRef(false);
  const last = useRef(null);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [, force] = useState(0);

  const S = 600; // espacio de dibujo interno
  const G = 40; // rejilla para medir cobertura

  const setup = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    cv.width = S;
    cv.height = S;
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, S, S);

    // glifo objetivo en un canvas oculto para medir cobertura
    const off = document.createElement("canvas");
    off.width = S;
    off.height = S;
    const octx = off.getContext("2d");
    const fs = target.length === 1 ? 400 : 230;
    octx.font = "900 " + fs + "px sans-serif";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#000";
    octx.fillText(target, S / 2, S / 2 + 10);
    const data = octx.getImageData(0, 0, S, S).data;
    const needed = [];
    const cell = S / G;
    for (let j = 0; j < G; j++)
      for (let i = 0; i < G; i++) {
        // muestreamos varios puntos de la celda (centro y esquinas)
        let hit = false;
        for (const [ox, oy] of [
          [0.5, 0.5],
          [0.2, 0.2],
          [0.8, 0.2],
          [0.2, 0.8],
          [0.8, 0.8],
        ]) {
          const x = Math.floor((i + ox) * cell);
          const y = Math.floor((j + oy) * cell);
          if (data[(y * S + x) * 4 + 3] > 60) {
            hit = true;
            break;
          }
        }
        if (hit) needed.push(j * G + i);
      }
    glyphRef.current = needed;
    coverRef.current = new Set();

    // plantilla punteada
    ctx.save();
    ctx.font = "900 " + fs + "px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#c4b5fd";
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 16]);
    ctx.strokeText(target, S / 2, S / 2 + 10);
    ctx.restore();
    setPct(0);
  }, [target]);

  useEffect(() => {
    setup();
  }, [setup]);

  useEffect(() => {
    speak("Dibuja la " + (target.length === 1 ? "letra " : "sílaba ") + target);
  }, [target]);

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * S,
      y: ((e.clientY - r.top) / r.height) * S,
    };
  };

  const mark = (p) => {
    const cover = coverRef.current;
    if (!cover) return;
    // contamos el grosor del trazo: celdas alrededor del punto
    const half = 17; // la mitad del grosor del pincel
    for (const [dx, dy] of [
      [0, 0],
      [half, half],
      [-half, half],
      [half, -half],
      [-half, -half],
    ]) {
      const gi =
        Math.floor(((p.y + dy) / S) * G) * G + Math.floor(((p.x + dx) / S) * G);
      if (glyphRef.current.includes(gi) && !cover.has(gi)) cover.add(gi);
    }
    const pctNow = cover.size / Math.max(1, glyphRef.current.length);
    setPct((prev) => Math.max(prev, pctNow));
  };

  const validate = () => {
    if (done) return;
    if (pct >= 0.6) {
      setDone(true);
      speak("¡Muy bien!");
    } else {
      buzz();
      speak("¡Casi! Sigue dibujando");
    }
  };

  const start = (e) => {
    if (done) return;
    e.preventDefault();
    drawing.current = true;
    const p = pos(e);
    last.current = p;
    mark(p);
  };

  const move = (e) => {
    if (!drawing.current || done) return;
    e.preventDefault();
    const p = pos(e);
    const ctx = canvasRef.current.getContext("2d");
    ctx.strokeStyle = "#7c3aed";
    ctx.lineWidth = 34;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    mark(p);
  };

  const end = () => {
    drawing.current = false;
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <span className="font-black text-purple-800 text-lg">
        ¡Dibuja con el dedo! ✍️
      </span>
      <canvas
        ref={canvasRef}
        className="w-64 h-64 rounded-3xl bg-white shadow-lg border-4 border-purple-300 touch-none"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerLeave={end}
      />
      <div className="w-48 h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-purple-500 transition-all"
          style={{ width: Math.round(pct * 100) + "%" }}
        />
      </div>
      <div className="flex gap-3">
        {!done && (
          <>
            <BigButton
              onClick={() => {
                setup();
                force((x) => x + 1);
              }}
              className="px-5 py-2 bg-white shadow text-gray-600"
            >
              🧽 Borrar
            </BigButton>
            <BigButton
              onClick={validate}
              className="px-5 py-2 bg-yellow-400 shadow text-yellow-900"
            >
              ✅ ¡Ya está!
            </BigButton>
          </>
        )}
        {done && (
          <BigButton
            onClick={onDone}
            className="px-8 py-3 bg-green-500 text-white shadow-lg text-xl"
          >
            ¡Muy bien! ✅
          </BigButton>
        )}
      </div>
    </div>
  );
}

// Leer en voz alta y validar con el micrófono
function normalizeSpeech(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function ReadAloud({ spec, onDone }) {
  const [state, setState] = useState("idle"); // idle | listening | ok | fail
  const recRef = useRef(null);
  const stateRef = useRef("idle");
  stateRef.current = state;
  const supported =
    typeof window !== "undefined" &&
    (window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    speak("Lee en voz alta: " + spec.target);
  }, [spec.target]);

  const check = (saidRaw) => {
    const said = normalizeSpeech(saidRaw);
    const t = normalizeSpeech(spec.target);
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
    } catch (e) {}
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <span className="font-black text-purple-800 text-lg text-center">
        📢 ¡Lee en voz alta{spec.kind === "sentence" ? " esta frase" : ""}!
      </span>
      {spec.emoji && <div className="text-5xl">{spec.emoji}</div>}
      <div
        className={
          "px-5 py-3 bg-white shadow-lg border-4 rounded-2xl font-black text-purple-800 lowercase text-center " +
          (spec.kind === "sentence" ? "text-2xl" : "text-5xl") +
          " " +
          (state === "ok" ? "border-green-500 bg-green-100" : "border-yellow-300")
        }
      >
        {spec.target}
      </div>
      <div className="flex items-center gap-3">
        <BigButton
          onClick={() => speak(spec.target)}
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

// ---------- Generador de niveles ----------
// 20 niveles en 4 franjas:
//  1-5   letra del bloque y sílabas (leer, escribir, decir, reconocer)
//  6-10  + palabras de 2 sílabas con la letra del bloque
//  11-15 + palabras de 2-3 sílabas con todas las letras aprendidas
//  16-18 + frases cortas (leer en voz alta)
//  19-20 + frases largas (leer en voz alta); el 20 es la gran frase final

function nSyllables(w) {
  const m = w.toLowerCase().match(/[aeiouáéíóúü]+/g);
  return m ? m.length : 1;
}

function makeExercises(block, level) {
  if (block.vowelsOnly) return makeVowelExercises(level);

  const exs = [];
  const syl = block.syllables;
  const words = block.words;
  const sylWords = block.sylWords;
  const twoSyl = words.filter((w) => nSyllables(w.w) === 2);
  const threeSyl = words.filter((w) => nSyllables(w.w) >= 3);
  const pool2 = twoSyl.length >= 3 ? twoSyl : words;
  const pool3 = threeSyl.length >= 2 ? threeSyl : words;
  const letter = block.letter.toLowerCase();

  // ---------- Franja 1-5: letra y sílabas ----------
  if (level === 1) {
    exs.push({ type: "intro" });
    exs.push({ type: "trace", target: letter });
  } else if (level === 2) {
    pick(syl, 2).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle([s, ...distractors(syl, s, 2)]),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    exs.push({ type: "trace", target: letter });
  } else if (level === 3) {
    pick(syl, 3).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle([s, ...distractors(syl, s, 3)]),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    exs.push({ type: "readaloud", target: letter, kind: "letter" });
  } else if (level === 4) {
    pick(syl, 3).forEach((s) =>
      exs.push({
        type: "listen",
        target: s,
        options: shuffle(syl),
        prompt: "Escucha y toca la sílaba 👂",
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({ type: "trace", target: s });
    exs.push({ type: "readaloud", target: s, kind: "syl" });
  } else if (level === 5) {
    pick(sylWords, 2).forEach((wd) =>
      exs.push({
        type: "firstsyl",
        word: wd.w,
        emoji: wd.e,
        syl: wd.syl,
        options: shuffle([wd.syl, ...distractors(syl, wd.syl, 2)]),
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({ type: "readaloud", target: s, kind: "syl" });
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  }
  // ---------- Franja 6-10: palabras de 2 sílabas con la letra del bloque ----------
  else if (level === 6) {
    pick(pool2, 2).forEach((wd) => {
      const other = pick(
        words.filter((x) => x.w !== wd.w),
        1
      )[0];
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, other.e]),
      });
    });
    exs.push({ type: "readaloud", target: pick(pool2, 1)[0].w, kind: "word", emoji: pick(pool2, 1)[0].e });
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 7) {
    pick(pool2, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        2
      ).map((x) => x.e);
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, ...others]),
      });
    });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 8) {
    pick(pool2, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        2
      ).map((x) => x.w);
      exs.push({
        type: "pickword",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.w, ...others]),
      });
    });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    const b = pick(pool2, 1)[0];
    exs.push({ type: "build", word: b.w, emoji: b.e });
  } else if (level === 9) {
    exs.push({ type: "trace", target: letter });
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "build", word: wd.w, emoji: wd.e })
    );
    pick(pool2, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
  } else if (level === 10) {
    // repaso de la franja 1-10
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "Repaso: ¿cuál es esta sílaba? 👂",
    });
    const sw = pick(sylWords, 1)[0];
    exs.push({
      type: "firstsyl",
      word: sw.w,
      emoji: sw.e,
      syl: sw.syl,
      options: shuffle(syl),
    });
    const wd = pick(pool2, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.e);
    exs.push({
      type: "read",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.e, ...others]),
    });
    exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 11-15: palabras de 2-3 sílabas, todas las letras ----------
  else if (level === 11) {
    pick(pool3, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        3
      ).map((x) => x.e);
      exs.push({
        type: "read",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.e, ...others]),
      });
    });
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
    exs.push({ type: "build", word: lw.w, emoji: lw.e });
  } else if (level === 12) {
    pick(pool3, 2).forEach((wd) => {
      const others = pick(
        words.filter((x) => x.w !== wd.w),
        3
      ).map((x) => x.w);
      exs.push({
        type: "pickword",
        word: wd.w,
        emoji: wd.e,
        options: shuffle([wd.w, ...others]),
      });
    });
    pick(pool3, 2).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
  } else if (level === 13) {
    pick(words, 3).forEach((wd) => {
      const idx = wd.w.split("").findIndex((l, i) => VOWELS.includes(l) && i > 0);
      if (idx > 0)
        exs.push({
          type: "fill",
          word: wd.w,
          emoji: wd.e,
          missing: idx,
          options: shuffle(VOWELS),
        });
    });
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
    exs.push({ type: "build", word: lw.w, emoji: lw.e });
  } else if (level === 14) {
    exs.push({ type: "trace", target: pick(syl, 1)[0] });
    pick(pool3, 2).forEach((wd) =>
      exs.push({ type: "build", word: wd.w, emoji: wd.e })
    );
    const lw = pick(pool3, 1)[0];
    exs.push({ type: "readaloud", target: lw.w, kind: "word", emoji: lw.e });
  } else if (level === 15) {
    // repaso de la franja 11-15
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "Repaso: ¿cuál es esta sílaba? 👂",
    });
    const wd = pick(pool3, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.w);
    exs.push({
      type: "pickword",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.w, ...others]),
    });
    exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 16-18: frases cortas (leer en voz alta) ----------
  else if (level === 16) {
    pick(block.sentences.short, 2).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
    const s = pick(syl, 1)[0];
    exs.push({
      type: "listen",
      target: s,
      options: shuffle(syl),
      prompt: "¿Cuál es esta sílaba? 👂",
    });
  } else if (level === 17) {
    pick(block.sentences.short, 3).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
  } else if (level === 18) {
    const sn = pick(block.sentences.short, 1)[0];
    exs.push({
      type: "readaloud",
      target: sn.text,
      kind: "sentence",
      emoji: sn.emoji,
    });
    const wd = pick(pool3, 1)[0];
    const others = pick(
      words.filter((x) => x.w !== wd.w),
      2
    ).map((x) => x.w);
    exs.push({
      type: "pickword",
      word: wd.w,
      emoji: wd.e,
      options: shuffle([wd.w, ...others]),
    });
    exs.push({ type: "build", word: wd.w, emoji: wd.e });
  }
  // ---------- Franja 19-20: frases largas (leer en voz alta) ----------
  else if (level === 19) {
    pick(block.sentences.long, 2).forEach((sn) =>
      exs.push({
        type: "readaloud",
        target: sn.text,
        kind: "sentence",
        emoji: sn.emoji,
      })
    );
  } else {
    // 20: ¡la gran frase final!
    const sn = block.sentences.long[block.sentences.long.length - 1];
    exs.push({
      type: "readaloud",
      target: sn.text,
      kind: "sentence",
      emoji: sn.emoji,
    });
  }
  return exs;
}

// Bloque de vocales: misma estructura de franjas
function makeVowelExercises(level) {
  const exs = [];
  if (level === 1) {
    exs.push({ type: "intro" });
    exs.push({ type: "trace", target: "a" });
  } else if (level === 2) {
    pick(VOWELS, 2).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle([v, ...distractors(VOWELS, v, 2)]),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "trace", target: "e" });
  } else if (level === 3) {
    pick(VOWELS, 2).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle([v, ...distractors(VOWELS, v, 3)]),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "readaloud", target: "i", kind: "letter" });
  } else if (level === 4) {
    pick(VOWELS, 3).forEach((v) =>
      exs.push({
        type: "listen",
        target: v,
        options: shuffle(VOWELS),
        prompt: "Escucha y toca la vocal 👂",
        big: true,
      })
    );
    exs.push({ type: "trace", target: "o" });
    exs.push({ type: "readaloud", target: "u", kind: "letter" });
  } else if (level === 5) {
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "firstvowel",
        word: wd.w,
        emoji: wd.e,
        v: wd.v,
        options: shuffle([wd.v, ...distractors(VOWELS, wd.v, 2)]),
      })
    );
    exs.push({ type: "readaloud", target: pick(VOWEL_WORDS, 1)[0].w, kind: "word", emoji: pick(VOWEL_WORDS, 1)[0].e });
  } else if (level >= 6 && level <= 10) {
    // palabras con vocal inicial, en voz alta
    pick(VOWEL_WORDS, 3).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "firstvowel",
        word: wd.w,
        emoji: wd.e,
        v: wd.v,
        options: shuffle(VOWELS),
      })
    );
  } else if (level >= 11 && level <= 15) {
    pick(VOWEL_WORDS, 3).forEach((wd) =>
      exs.push({ type: "readaloud", target: wd.w, kind: "word", emoji: wd.e })
    );
    pick(VOWEL_WORDS, 2).forEach((wd) =>
      exs.push({
        type: "fill",
        word: wd.w,
        emoji: wd.e,
        missing: 0,
        options: shuffle(VOWELS),
      })
    );
  } else if (level >= 16 && level <= 18) {
    // frases cortas: combinaciones de vocales
    pick(["a e", "i o", "o u", "a i", "e u"], 3).forEach((t) =>
      exs.push({ type: "readaloud", target: t, kind: "sentence", emoji: "👄" })
    );
  } else if (level === 19) {
    exs.push({ type: "readaloud", target: "a e i o", kind: "sentence", emoji: "👄" });
    exs.push({ type: "readaloud", target: "e i o u", kind: "sentence", emoji: "👄" });
  } else {
    // 20: todas las vocales
    exs.push({ type: "readaloud", target: "a e i o u", kind: "sentence", emoji: "👑" });
  }
  return exs;
}
// ---------- Sesión (un nivel) ----------

function Session({ block, level, onWin, onExit }) {
  const [exercises] = useState(() => makeExercises(block, level));
  const [exIdx, setExIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);

  const next = useCallback(() => {
    const isLast = exIdx + 1 >= exercises.length;
    if (isLast) {
      setCelebrate(true);
      speak("¡Muy bien!");
    } else {
      setExIdx((i) => i + 1);
    }
  }, [exIdx, exercises.length]);

  if (celebrate) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-100 to-emerald-200 flex flex-col items-center justify-center p-6 gap-4">
        <div className="text-8xl">🎉</div>
        <h2 className="text-3xl font-black text-green-800 text-center">
          ¡Nivel {level} completado, Gabi!
        </h2>
        <div className="text-4xl">{"⭐".repeat(Math.min(exercises.length, 6))}</div>
        <div className="flex gap-3 mt-2">
          <BigButton
            onClick={onWin}
            className="px-6 py-3 bg-green-500 shadow text-white"
          >
            ✅ Seguir
          </BigButton>
        </div>
      </div>
    );
  }

  const ex = exercises[exIdx];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-purple-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-2">
          <BigButton
            onClick={onExit}
            className="px-3 py-1 bg-white shadow text-gray-600 text-sm"
          >
            ⬅️ Salir
          </BigButton>
          <span className="font-black text-purple-700">
            Nivel {level} · {block.emoji}
          </span>
        </div>
        <div className="w-full h-3 bg-white/60 rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-purple-500 transition-all"
            style={{ width: `${(exIdx / exercises.length) * 100}%` }}
          />
        </div>
        <div className="bg-white/70 backdrop-blur rounded-3xl shadow-xl p-6 flex items-center justify-center">
          {ex.type === "intro" && (
            <IntroCard key={exIdx} block={block} onDone={next} />
          )}
          {ex.type === "listen" && (
            <ListenPick
              key={exIdx}
              target={ex.target}
              options={ex.options}
              prompt={ex.prompt}
              big={ex.big}
              onDone={next}
            />
          )}
          {ex.type === "read" && (
            <ReadWord
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              options={ex.options}
              onDone={next}
            />
          )}
          {ex.type === "firstsyl" && (
            <FirstSyllable
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              syl={ex.syl}
              options={ex.options}
              onDone={next}
            />
          )}
          {ex.type === "firstvowel" && (
            <FirstVowel
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              v={ex.v}
              options={ex.options}
              onDone={next}
            />
          )}
          {ex.type === "pickword" && (
            <PickWord
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              options={ex.options}
              onDone={next}
            />
          )}
          {ex.type === "build" && (
            <BuildWord
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              onDone={next}
            />
          )}
          {ex.type === "trace" && (
            <TraceLetter key={exIdx} target={ex.target} onDone={next} />
          )}
          {ex.type === "fill" && (
            <FillBlank
              key={exIdx}
              word={ex.word}
              emoji={ex.emoji}
              missing={ex.missing}
              options={ex.options}
              onDone={next}
            />
          )}
          {ex.type === "readaloud" && (
            <ReadAloud key={exIdx} spec={ex} onDone={next} />
          )}
        </div>
        <p className="text-center text-xs text-gray-400 font-bold mt-3">
          Ejercicio {exIdx + 1} de {exercises.length}
        </p>
      </div>
    </div>
  );
}

// ---------- App ----------

export default function App() {
  const [view, setView] = useState("home"); // home | levels | session | gallery
  const [block, setBlock] = useState(null);
  const [level, setLevel] = useState(1);
  const [sessionKey, setSessionKey] = useState(0);
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const getBlockDone = (id) => progress.completed[id] || 0;

  const winLevel = () => {
    setProgress((p) => {
      const done = p.completed[block.id] || 0;
      return {
        completed: { ...p.completed, [block.id]: Math.max(done, level) },
        stars: p.stars + 5,
      };
    });
    // si hay siguiente nivel, seguimos en el mapa
    setView("levels");
  };

  return (
    <div className="font-sans">
      {view === "home" && (
        <Home
          stars={progress.stars}
          getBlockDone={getBlockDone}
          onStart={(b) => {
            setBlock(b);
            setView("levels");
          }}
          onGallery={() => setView("gallery")}
        />
      )}
      {view === "levels" && block && (
        <LevelMap
          block={block}
          progress={progress}
          onBack={() => setView("home")}
          onPlay={(b, lvl) => {
            setLevel(lvl);
            setSessionKey((k) => k + 1);
            setView("session");
          }}
        />
      )}
      {view === "session" && block && (
        <Session
          key={sessionKey}
          block={block}
          level={level}
          onWin={winLevel}
          onExit={() => setView("levels")}
        />
      )}
      {view === "gallery" && <Gallery onBack={() => setView("home")} />}
      <style>{`
        .shake { animation: shake 0.4s; }
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          25% { transform: translateX(-6px); }
          75% { transform: translateX(6px); }
        }
        .animate-pulse-slow { animation: pulseS 1.8s infinite; }
        @keyframes pulseS {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
      `}</style>
    </div>
  );
}
