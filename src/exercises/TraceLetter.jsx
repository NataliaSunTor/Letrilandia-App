import React, { useState, useEffect, useRef, useCallback } from "react";
import { speak } from "../lib/speech.js";
import { buzz } from "../lib/feedback.js";
import { shuffle, pick, distractors } from "../engine/options.js";
import BigButton from "../ui/BigButton.jsx";
import SpeakerButton from "../ui/SpeakerButton.jsx";
import CONFIG from "../config.js";

// "a" minúscula redondeada de los niños (ɑ): círculo + palo derecho, sin "sombrero".
// Se dibuja con trazados (no con fuente) para que salga igual en todos los dispositivos.
function drawA(c, cx, cy, r, fill) {
  c.beginPath();
  c.arc(cx - r * 0.08, cy, r * 0.82, 0, Math.PI * 2);
  if (fill) {
    c.fill();
    c.fillRect(cx + r * 0.58, cy - r * 0.82, r * 0.3, r * 1.64);
  } else {
    c.stroke();
    c.beginPath();
    c.moveTo(cx + r * 0.73, cy - r * 0.82);
    c.lineTo(cx + r * 0.73, cy + r * 0.82);
    c.stroke();
  }
}

export default function TraceLetter({ target, onDone }) {
  const canvasRef = useRef(null);
  const glyphRef = useRef(null); // celdas del dibujo objetivo
  const coverRef = useRef(null); // celdas ya tapadas
  const drawing = useRef(false);
  const last = useRef(null);
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [, force] = useState(0);

  const S = CONFIG.trace.size; // espacio de dibujo interno
  const G = CONFIG.trace.grid; // rejilla para medir cobertura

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
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#000";
    if (target === "a") {
      drawA(octx, S / 2, S / 2 + 10, fs * 0.33, true);
    } else {
      octx.font = "900 " + fs + "px sans-serif";
      octx.fillText(target, S / 2, S / 2 + 10);
    }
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
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = "#c4b5fd";
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 16]);
    if (target === "a") {
      drawA(ctx, S / 2, S / 2 + 10, fs * 0.33, false);
    } else {
      ctx.font = "900 " + fs + "px sans-serif";
      ctx.strokeText(target, S / 2, S / 2 + 10);
    }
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
    const half = CONFIG.trace.brushWidth / 2; // la mitad del grosor del pincel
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
    if (pct >= CONFIG.trace.coverageThreshold) {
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
    ctx.lineWidth = CONFIG.trace.brushWidth;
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
      <div className="flex gap-3 items-center">
        <SpeakerButton onClick={() => speak(target)} />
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
