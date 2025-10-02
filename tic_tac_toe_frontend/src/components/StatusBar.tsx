"use client";
import React from "react";
import { theme, cn } from "@/theme/theme";

interface StatusBarProps {
  current: "X" | "O" | null;
  winner: "X" | "O" | "DRAW" | null;
  youAre: "X" | "O" | null;
  players: number;
}

// PUBLIC_INTERFACE
export function StatusBar({ current, winner, youAre, players }: StatusBarProps) {
  const status =
    winner === "DRAW"
      ? "It's a draw."
      : winner
      ? `Winner: ${winner}`
      : current
      ? `Turn: ${current}`
      : "Waiting for players...";

  return (
    <div
      className="w-full max-w-md mx-auto mt-6 rounded-xl bg-white border border-slate-200/70 shadow-sm px-4 py-3
      bg-gradient-to-br from-white to-blue-50/40"
      style={{ color: theme.colors.text }}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm px-2 py-1 rounded-md border",
              winner
                ? "bg-green-50 text-green-700 border-green-200"
                : current === "X"
                ? "bg-blue-50 text-blue-700 border-blue-200"
                : current === "O"
                ? "bg-amber-50 text-amber-700 border-amber-200"
                : "bg-slate-50 text-slate-600 border-slate-200"
            )}
          >
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {status}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
            You: {youAre ?? "—"}
          </span>
          <span className="px-2 py-1 rounded-md bg-slate-50 text-slate-600 border border-slate-200">
            Players: {players}
          </span>
        </div>
      </div>
    </div>
  );
}
