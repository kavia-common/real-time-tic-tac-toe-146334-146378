"use client";
import React from "react";
import { theme } from "@/theme/theme";

// PUBLIC_INTERFACE
export function Header() {
  return (
    <header className="w-full max-w-3xl mx-auto">
      <div
        className="rounded-2xl shadow-sm bg-white/80 backdrop-blur border border-blue-100/40 px-6 py-5
        bg-gradient-to-br from-white to-blue-50/40"
        style={{ color: theme.colors.text }}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl flex items-center justify-center bg-blue-500/10 text-blue-600 shadow-inner">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M7 7l10 10M17 7L7 17M3 12h18M12 3v18" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-slate-800">Ocean Tic Tac Toe</h1>
              <p className="text-slate-500 text-sm">Real-time two-player game</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="px-2 py-1 rounded-md bg-amber-100 text-amber-700 border border-amber-200">
              Ocean Professional
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
