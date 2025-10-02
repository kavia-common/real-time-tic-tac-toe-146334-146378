"use client";
import React from "react";
import { cn } from "@/theme/theme";

type CellVal = "X" | "O" | "";

interface BoardProps {
  board: CellVal[];
  disabled?: boolean;
  onCellClick: (index: number) => void;
}

// PUBLIC_INTERFACE
export function Board({ board, onCellClick, disabled }: BoardProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-3 gap-3 w-[min(92vw,26rem)] aspect-square mx-auto",
        disabled && "opacity-90"
      )}
      aria-label="Tic Tac Toe Board"
      role="grid"
    >
      {board.map((val, idx) => {
        const isX = val === "X";
        const isO = val === "O";
        return (
          <button
            key={idx}
            role="gridcell"
            aria-label={`Cell ${idx + 1} ${val ? "occupied by " + val : "empty"}`}
            disabled={disabled || !!val}
            onClick={() => onCellClick(idx)}
            className={cn(
              "relative rounded-2xl bg-white shadow-sm border border-slate-200/70",
              "transition-all duration-200",
              "hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60",
              "active:translate-y-0",
              "group"
            )}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-gray-50 pointer-events-none" />
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity bg-amber-300/5" />
            <span
              className={cn(
                "relative z-10 select-none text-5xl sm:text-6xl font-semibold",
                isX ? "text-blue-600" : isO ? "text-amber-500" : "text-slate-300"
              )}
              aria-hidden="true"
            >
              {!val && "·"}
              {isX && (
                /* Chess Knight for X */
                <svg
                  viewBox="0 0 24 24"
                  className="inline-block align-middle size-12 sm:size-14"
                  fill="currentColor"
                  role="img"
                  aria-label="Knight"
                >
                  <path d="M7 20h10v-2.5c0-.83-.67-1.5-1.5-1.5H13v-2c0-1.1.9-2 2-2h.75c.69 0 1.25-.56 1.25-1.25V9.5c0-.66-.26-1.29-.73-1.76l-2.38-2.38a2.5 2.5 0 00-1.77-.73H10c-.55 0-1 .45-1 1v1.25l-2.2 2.2a3 3 0 00-.8 2.04V12c0 .55.45 1 1 1h2v2H7.5C6.67 15 6 15.67 6 16.5V20zm2-1v-2.5c0-.28.22-.5.5-.5H11v-3.5a.5.5 0 00-.5-.5H7.5a.5.5 0 01-.5-.5v-.74c0-.4.16-.78.44-1.06L9 7.94V6.63c0-.35.28-.63.63-.63h1.32c.4 0 .78.16 1.06.44l2.38 2.38c.2.2.31.47.31.75v1.25a.25.25 0 01-.25.25H15a3 3 0 00-3 3V17h3.5c.28 0 .5.22.5.5V19H9z" />
                </svg>
              )}
              {isO && (
                /* Chess Queen for O */
                <svg
                  viewBox="0 0 24 24"
                  className="inline-block align-middle size-12 sm:size-14"
                  fill="currentColor"
                  role="img"
                  aria-label="Queen"
                >
                  <path d="M5 19h14v1H5v-1zm1.5-2h11l-1.64-3.28a.99.99 0 00-.9-.55H9.04c-.38 0-.73.22-.9.55L6.5 17zM7 7a2 2 0 113.24 1.56L12 11l1.76-2.44A2 2 0 1117 7c0 .35-.09.68-.24.97L20 10l-2 2-2-1-4 6-4-6-2 1-2-2 3.24-2.03A2 2 0 017 7z" />
                </svg>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
