import React, { useState } from "react";
import BigButton from "../ui/BigButton.jsx";
import { BLOCKS } from "../data/index.js";
import { getStats, resetStats } from "../lib/stats.js";

// Pantalla para adultos (issue #12): errores por bloque y tipo de ejercicio
export default function Stats({ profile, onBack }) {
  const [stats, setStats] = useState(() => getStats(profile.id));

  const rows = Object.entries(stats)
    .map(([blockId, types]) => {
      const b = BLOCKS.find((x) => x.id === blockId);
      const entries = Object.entries(types);
      const total = entries.reduce((a, [, t]) => a + t.ok + t.fail, 0);
      const fails = entries.reduce((a, [, t]) => a + t.fail, 0);
      const worst = entries.sort((a, c) => c[1].fail - a[1].fail)[0];
      return {
        blockId,
        label: b ? `${b.emoji} ${b.letter}` : blockId,
        entries,
        total,
        fails,
        worst,
      };
    })
    .sort((a, b) => b.fails - a.fails);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-gray-200 p-6">
      <div className="max-w-md mx-auto">
        <BigButton
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-white shadow text-purple-700"
        >
          ⬅️ Volver
        </BigButton>
        <h2 className="text-2xl font-black text-purple-800 mb-1">
          📊 Progreso de {profile.name}
        </h2>
        <p className="text-sm text-gray-500 font-bold mb-4">
          Intentos fallidos por ejercicio (lo que más le cuesta)
        </p>
        {rows.length === 0 && (
          <p className="text-center text-gray-500 font-bold bg-white rounded-2xl p-6 shadow">
            Aún no hay estadísticas. ¡Juega un nivel! 🎮
          </p>
        )}
        {rows.map((r) => (
          <div key={r.blockId} className="bg-white rounded-2xl shadow p-4 mb-3">
            <div className="flex items-center justify-between">
              <span className="text-xl font-black text-purple-800">{r.label}</span>
              <span className="text-sm font-bold text-gray-500">
                {r.total} intentos · <span className="text-red-500">❌ {r.fails}</span>
              </span>
            </div>
            {r.worst && r.worst[1].fail > 0 && (
              <p className="text-sm font-bold text-red-500 mt-1">
                Le cuesta: <span className="uppercase">{r.worst[0]}</span> (❌{r.worst[1].fail})
              </p>
            )}
            <div className="flex flex-wrap gap-2 mt-2">
              {r.entries.map(([type, t]) => (
                <span
                  key={type}
                  className={
                    "px-2 py-1 rounded-full text-xs font-black " +
                    (t.fail > 0
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600")
                  }
                >
                  {type} ❌{t.fail} ✅{t.ok}
                </span>
              ))}
            </div>
          </div>
        ))}
        {rows.length > 0 && (
          <BigButton
            onClick={() => {
              if (window.confirm("¿Borrar todas las estadísticas?"))
                resetStats(profile.id);
              setStats(getStats(profile.id));
            }}
            className="mt-2 w-full p-3 bg-white shadow text-gray-500"
          >
            🗑️ Borrar estadísticas
          </BigButton>
        )}
      </div>
    </div>
  );
}
