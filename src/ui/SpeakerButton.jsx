import React from "react";
import BigButton from "./BigButton.jsx";

export default function SpeakerButton({ onClick }) {
  return (
    <BigButton
      onClick={onClick}
      className="bg-white shadow-md border-4 border-yellow-300 w-16 h-16 flex items-center justify-center text-3xl hover:bg-yellow-50"
    >
      🔊
    </BigButton>
  );
}
