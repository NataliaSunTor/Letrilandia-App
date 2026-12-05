import React, { useState, useEffect, useMemo } from "react";
import Home from "./screens/Home.jsx";
import Welcome from "./screens/Welcome.jsx";
import LevelMap from "./screens/LevelMap.jsx";
import Session from "./screens/Session.jsx";
import Gallery from "./screens/Gallery.jsx";
import Stats from "./screens/Stats.jsx";
import useProgress from "./state/useProgress.js";
import {
  BLOCKS,
  N_LEVELS,
  validateBlocks,
} from "./data/index.js";
import { makeReviewBlock } from "./engine/review.js";
import {
  listProfiles,
  createProfile,
  getActiveProfile,
  setActiveProfile,
} from "./lib/storage.js";
import { setStatsProfile } from "./lib/stats.js";

if (import.meta.env.DEV) validateBlocks();

export default function App() {
  const [profile, setProfile] = useState(() => getActiveProfile());
  const changeProfile = (p) => {
    setActiveProfile(p.id);
    setProfile(p);
  };
  // Primer uso (sin perfiles): se pide el nombre del niño antes de entrar
  if (!profile) {
    return (
      <Welcome
        onSubmit={(name) => {
          const p = createProfile(name);
          setActiveProfile(p.id);
          setProfile(p);
        }}
      />
    );
  }
  // key=profile.id: al cambiar de perfil se remonta todo y se carga su progreso
  return (
    <AppInner key={profile.id} profile={profile} onProfileChange={changeProfile} />
  );
}

function AppInner({ profile, onProfileChange }) {
  const [view, setView] = useState("home"); // home | levels | session | gallery | stats
  const [block, setBlock] = useState(null);
  const [level, setLevel] = useState(1);
  const [isReview, setIsReview] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const { progress, stars, completeLevel } = useProgress(profile);

  useEffect(() => {
    setStatsProfile(profile.id);
  }, [profile.id]);

  const getBlockDone = (id) => progress.completed[id] || 0;

  // repaso global: disponible cuando hay al menos 2 bloques con progreso
  const reviewBlock = useMemo(
    () => makeReviewBlock(BLOCKS, getBlockDone),
    [progress]
  );
  const canReview =
    BLOCKS.filter((b) => !b.vowelsOnly && getBlockDone(b.id) > 0).length >= 2;

  const winLevel = () => {
    if (block && block.id !== "repaso") completeLevel(block.id, level);
    setView(isReview ? "home" : "levels");
    setIsReview(false);
  };

  const startReview = () => {
    setBlock(reviewBlock);
    setLevel(1 + Math.floor(Math.random() * N_LEVELS));
    setIsReview(true);
    setSessionKey((k) => k + 1);
    setView("session");
  };

  const handleCreateProfile = (name) => {
    const p = createProfile(name);
    onProfileChange(p);
  };

  return (
    <div className="font-sans">
      {view === "home" && (
        <Home
          stars={stars}
          getBlockDone={getBlockDone}
          profiles={listProfiles()}
          activeProfile={profile}
          onSelectProfile={onProfileChange}
          onCreateProfile={handleCreateProfile}
          onStart={(b) => {
            setBlock(b);
            setView("levels");
          }}
          onGallery={() => setView("gallery")}
          onStats={() => setView("stats")}
          onReview={canReview ? startReview : null}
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
          profileName={profile.name}
          onWin={winLevel}
          onExit={() => {
            setView(isReview ? "home" : "levels");
            setIsReview(false);
          }}
        />
      )}
      {view === "gallery" && <Gallery onBack={() => setView("home")} />}
      {view === "stats" && (
        <Stats profile={profile} onBack={() => setView("home")} />
      )}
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
