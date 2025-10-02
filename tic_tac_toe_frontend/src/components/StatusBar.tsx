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
  const IconKnight = (
    <svg viewBox="0 0 24 24" className="inline size-4 align-[-2px] text-blue-700" fill="currentColor" aria-hidden="true">
      <path d="M7 20h10v-2.5c0-.83-.67-1.5-1.5-1.5H13v-2c0-1.1.9-2 2-2h.75c.69 0 1.25-.56 1.25-1.25V9.5c0-.66-.26-1.29-.73-1.76l-2.38-2.38a2.5 2.5 0 00-1.77-.73H10c-.55 0-1 .45-1 1v1.25l-2.2 2.2a3 3 0 00-.8 2.04V12c0 .55.45 1 1 1h2v2H7.5C6.67 15 6 15.67 6 16.5V20z" />
    </svg>
  );
  const IconQueen = (
    <svg viewBox="0 0 24 24" className="inline size-4 align-[-2px] text-amber-700" fill="currentColor" aria-hidden="true">
      <path d="M5 19h14v1H5v-1zm1.5-2h11l-1.64-3.28a.99.99 0 00-.9-.55H9.04c-.38 0-.73.22-.9.55L6.5 17zM7 7a2 2 0 113.24 1.56L12 11l1.76-2.44A2 2 0 1117 7c0 .35-.09.68-.24.97L20 10l-2 2-2-1-4 6-4-6-2 1-2-2 3.24-2.03A2 2 0 017 7z" />
    </svg>
  );

  const asIcon = (p: "X" | "O") => (p === "X" ? <>{IconKnight} Knight</> : <>{IconQueen} Queen</>);

  const status =
    winner === "DRAW"
      ? "It's a draw."
      : winner
      ? <>Winner: {asIcon(winner)}</>
      : current
      ? <>Turn: {asIcon(current)}</>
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
            <span className="whitespace-nowrap">{status}</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
            You:{" "}
            {youAre
              ? youAre === "X"
                ? <><svg viewBox="0 0 24 24" className="inline size-4 align-[-2px] mr-1" fill="currentColor" aria-hidden="true"><path d="M7 20h10v-2.5c0-.83-.67-1.5-1.5-1.5H13v-2c0-1.1.9-2 2-2h.75c.69 0 1.25-.56 1.25-1.25V9.5c0-.66-.26-1.29-.73-1.76l-2.38-2.38a2.5 2.5 0 00-1.77-.73H10c-.55 0-1 .45-1 1v1.25l-2.2 2.2a3 3 0 00-.8 2.04V12c0 .55.45 1 1 1h2v2H7.5C6.67 15 6 15.67 6 16.5V20z" /></svg>Knight</>
                : <><svg viewBox="0 0 24 24" className="inline size-4 align-[-2px] mr-1" fill="currentColor" aria-hidden="true"><path d="M5 19h14v1H5v-1zm1.5-2h11l-1.64-3.28a.99.99 0 00-.9-.55H9.04c-.38 0-.73.22-.9.55L6.5 17zM7 7a2 2 0 113.24 1.56L12 11l1.76-2.44A2 2 0 1117 7c0 .35-.09.68-.24.97L20 10l-2 2-2-1-4 6-4-6-2 1-2-2 3.24-2.03A2 2 0 017 7z" /></svg>Queen</>
              : "—"}
          </span>
          <span className="px-2 py-1 rounded-md bg-slate-50 text-slate-600 border border-slate-200">
            Players: {players}
          </span>
        </div>
      </div>
    </div>
  );
}
