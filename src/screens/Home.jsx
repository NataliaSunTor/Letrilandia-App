import React, { useState } from "react";
import BigButton from "../ui/BigButton.jsx";
import { BLOCKS, N_LEVELS } from "../data/index.js";

export default function Home({
  onStart,
  onGallery,
  onStats,
  onReview,
  stars,
  getBlockDone,
  profiles,
  activeProfile,
  onSelectProfile,
  onCreateProfile,
}) {
  const [creating, setCreating] = useState(false);
  const [newName, setNewName] = useState("");
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-purple-100 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-center text-3xl font-black text-purple-800 mt-2">
          Letrilandia 🏰
        </h1>
        <p className="text-center text-gray-500 font-bold mb-1">
          ¡{N_LEVELS} niveles por letra!
        </p>
        <div className="text-center mb-3 text-yellow-500 text-xl font-black">
          ⭐ {stars}
        </div>

        {/* Selector de perfil (multi-perfil #17) */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          {profiles.map((p) => (
            <BigButton
              key={p.id}
              onClick={() => onSelectProfile(p)}
              className={
                "px-3 py-1 text-sm shadow " +
                (p.id === activeProfile.id
                  ? "bg-purple-600 text-white"
                  : "bg-white text-purple-700")
              }
            >
              👤 {p.name}
            </BigButton>
          ))}
          {creating ? (
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const n = newName.trim();
                if (n) {
                  onCreateProfile(n);
                  setNewName("");
                  setCreating(false);
                }
              }}
            >
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Nombre"
                autoFocus
                maxLength={20}
                className="w-28 px-3 py-1 text-sm rounded-2xl shadow font-extrabold text-purple-800 outline-none bg-white"
              />
              <BigButton className="px-3 py-1 text-sm bg-green-500 text-white shadow">
                ✅
              </BigButton>
            </form>
          ) : (
            <BigButton
              onClick={() => setCreating(true)}
              className="px-3 py-1 text-sm bg-white shadow text-gray-600"
            >
              ➕
            </BigButton>
          )}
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
        <div className="flex gap-3 mt-3">
          {onReview && (
            <BigButton
              onClick={onReview}
              className="flex-1 p-3 bg-cyan-500 shadow text-white flex items-center justify-center gap-2"
            >
              🎲 Repaso global
            </BigButton>
          )}
          <BigButton
            onClick={onStats}
            className="flex-1 p-3 bg-white shadow text-purple-700 flex items-center justify-center gap-2"
          >
            📊 Para adultos
          </BigButton>
        </div>
      </div>
    </div>
  );
}
