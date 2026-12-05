import { useState, useEffect, useCallback } from "react";
import { loadProgress, saveProgress } from "../lib/storage.js";

export default function useProgress() {
  const [progress, setProgress] = useState(loadProgress);
  useEffect(() => saveProgress(progress), [progress]);
  const completeLevel = useCallback((blockId, level) => {
    setProgress((p) => {
      const done = p.completed[blockId] || 0;
      return {
        completed: { ...p.completed, [blockId]: Math.max(done, level) },
        stars: p.stars + 5,
      };
    });
  }, []);
  return { progress, stars: progress.stars, completeLevel };
}
