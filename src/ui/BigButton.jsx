import React from "react";

export default function BigButton({ onClick, className = "", children, disabled }) {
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
