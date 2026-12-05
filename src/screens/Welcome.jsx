import React, { useState } from "react";
import BigButton from "../ui/BigButton.jsx";

// Pantalla de primer uso: se pide el nombre del niño y se crea su perfil.
// Así la app sirve para varios compañeros, cada uno con su progreso aparte.
export default function Welcome({ onSubmit }) {
  const [name, setName] = useState("");
  const canSubmit = name.trim().length > 0;
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-purple-100 p-6 flex items-center justify-center">
      <div className="max-w-md w-full text-center">
        <div className="text-7xl mb-3">🏰</div>
        <h1 className="text-4xl font-black text-purple-800 mb-2">Letrilandia</h1>
        <p className="font-bold text-gray-500 mb-6">
          ¿Cómo te llamas? Guardo tus estrellas y tu progreso con tu nombre.
        </p>
        <form
          className="flex gap-2 justify-center"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) onSubmit(name.trim());
          }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            autoFocus
            maxLength={20}
            className="flex-1 min-w-0 px-4 py-3 rounded-3xl shadow font-extrabold text-purple-800 outline-none bg-white"
          />
          <BigButton
            disabled={!canSubmit}
            className="px-5 py-3 bg-purple-600 text-white shadow-lg text-xl disabled:opacity-40"
          >
            ▶️
          </BigButton>
        </form>
        <p className="text-xs text-gray-400 font-bold mt-4">
          Cada niño entra con su nombre: perfiles separados en este dispositivo 📱
        </p>
      </div>
    </div>
  );
}
