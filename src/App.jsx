import React, { useState } from "react";
import Home from "./screens/Home.jsx";
import LevelMap from "./screens/LevelMap.jsx";
import Session from "./screens/Session.jsx";
import Gallery from "./screens/Gallery.jsx";
import useProgress from "./state/useProgress.js";
import { validateBlocks } from "./data/index.js";

if (import.meta.env.DEV) validateBlocks();

export default function App() {
  const [view, setView] = useState("home"); // home | levels | session | gallery
  const [block, setBlock] = useState(null);
  const [level, setLevel] = useState(1);
  const [sessionKey, setSessionKey] = useState(0);
  const { progress, stars, completeLevel } = useProgress();

  const getBlockDone = (id) => progress.completed[id] || 0;

  const winLevel = () => {
    completeLevel(block.id, level);
    setView("levels");
  };

  return (
    <div className="font-sans">
      {view === "home" && (
        <Home
          stars={stars}
          getBlockDone={getBlockDone}
          onStart={(b) => { setBlock(b); setView("levels"); }}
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
