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
            >
              {val || "·"}
            </span>
          </button>
        );
      })}
    </div>
  );
}
