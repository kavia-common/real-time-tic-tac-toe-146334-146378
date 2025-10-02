"use client";
import React from "react";
import { cn } from "@/theme/theme";

interface ControlsProps {
  onNewGame: () => void;
  onCopyLink?: () => void;
  disabled?: boolean;
}

// PUBLIC_INTERFACE
export function Controls({ onNewGame, onCopyLink, disabled }: ControlsProps) {
  return (
    <div className="w-full max-w-md mx-auto mt-5 flex items-center justify-center gap-3">
      <button
        onClick={onNewGame}
        disabled={disabled}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 rounded-lg",
          "bg-blue-600 text-white shadow-sm border border-blue-700/30",
          "hover:bg-blue-700 active:bg-blue-800",
          "transition-colors disabled:opacity-60"
        )}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
        New Game
      </button>

      <button
        onClick={onCopyLink}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 rounded-lg",
          "bg-amber-500 text-white shadow-sm border border-amber-600/30",
          "hover:bg-amber-600 active:bg-amber-700",
          "transition-colors"
        )}
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8 7h8a2 2 0 012 2v8a2 2 0 01-2 2H8m0-12a2 2 0 00-2 2v8m2-10V5a2 2 0 012-2h4a2 2 0 012 2v2" />
        </svg>
        Copy Link
      </button>
    </div>
  );
}
