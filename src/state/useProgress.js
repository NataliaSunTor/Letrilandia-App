import { useState, useEffect, useCallback } from "react";
import { loadProgress, saveProgress } from "../lib/storage.js";

// Progreso del perfil activo (App remonta este hook al cambiar de perfil con key=)
export default function useProgress(profile) {
  const pid = profile?.id || "default";
  const [progress, setProgress] = useState(() => loadProgress(pid));
  useEffect(() => {
    saveProgress(pid, progress);
  }, [progress, pid]);
  const completeLevel = useCallback(
    (blockId, level) => {
      setProgress((p) => {
        const done = p.completed[blockId] || 0;
        return {
          completed: { ...p.completed, [blockId]: Math.max(done, level) },
          stars: p.stars + 5,
        };
      });
    },
    []
  );
  return { progress, stars: progress.stars, completeLevel };
}
