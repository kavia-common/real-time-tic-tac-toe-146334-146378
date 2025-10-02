"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Board } from "@/components/Board";
import { StatusBar } from "@/components/StatusBar";
import { Controls } from "@/components/Controls";
import { getWS, WSMessage } from "@/lib/wsClient";

/**
 * The main game screen combining Header, Board, Status, and Controls.
 * Manages a "roomId" from the URL and keeps real-time state via WebSocket.
 */

type CellVal = "X" | "O" | "";
type Winner = "X" | "O" | "DRAW" | null;

const emptyBoard: CellVal[] = Array(9).fill("");

function getOrCreateRoomId(): string {
  const url = new URL(window.location.href);
  const roomId = url.searchParams.get("room") || crypto.randomUUID().slice(0, 8);
  if (!url.searchParams.get("room")) {
    url.searchParams.set("room", roomId);
    window.history.replaceState({}, "", url.toString());
  }
  return roomId;
}

export default function Home() {
  const [board, setBoard] = useState<CellVal[]>(emptyBoard);
  const [current, setCurrent] = useState<"X" | "O" | null>(null);
  const [winner, setWinner] = useState<Winner>(null);
  const [players, setPlayers] = useState<number>(1);
  const [youAre, setYouAre] = useState<"X" | "O" | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);

  // derive disabled if there's winner or not your turn
  const myTurn = useMemo(() => {
    if (!youAre || !current || winner) return false;
    return youAre === current;
  }, [youAre, current, winner]);

  useEffect(() => {
    const id = getOrCreateRoomId();
    setRoomId(id);

    const ws = getWS();

    const unsub = ws.subscribe((msg) => {
      // incoming server messages
      if (msg?.type === "assign" && (msg.symbol === "X" || msg.symbol === "O")) {
        setYouAre(msg.symbol);
      }
      if (msg?.type === "players" && typeof msg.count === "number") {
        setPlayers(msg.count);
      }
      if (msg?.type === "state") {
        const b = (msg.board as string[]) ?? emptyBoard;
        setBoard(b.map((v) => (v === "X" || v === "O" ? v : "")));
        setCurrent(msg.current ?? null);
        setWinner((msg.winner as Winner) ?? null);
      }
    });

    // join room
    const joinMsg: WSMessage = { type: "join", roomId: id };
    ws.send(joinMsg);

    return () => {
      unsub();
      // keep connection for SPA; do not close here to allow navigation
    };
  }, []);

  // PUBLIC_INTERFACE
  const handleCellClick = useCallback(
    (index: number) => {
      if (winner || board[index] !== "" || !myTurn) return;
      const ws = getWS();
      const move: WSMessage = { type: "move", index };
      ws.send(move);
    },
    [winner, board, myTurn]
  );

  // PUBLIC_INTERFACE
  const handleNewGame = useCallback(() => {
    const ws = getWS();
    const reset: WSMessage = { type: "reset" };
    ws.send(reset);
  }, []);

  // PUBLIC_INTERFACE
  const handleCopyLink = useCallback(() => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).catch(() => {
      // No-op if clipboard not available
    });
  }, []);

  return (
    <main className="w-full max-w-5xl mx-auto flex flex-col gap-6">
      <Header />

      <section
        className="mx-auto w-full max-w-3xl rounded-2xl p-6 shadow-sm border border-slate-200/70
        bg-white bg-gradient-to-br from-blue-500/10 to-gray-50"
        aria-label="Game Area"
      >
        <div className="flex flex-col items-center gap-5">
          <Board board={board} onCellClick={handleCellClick} disabled={!!winner || !myTurn} />
          <StatusBar current={current} winner={winner} youAre={youAre} players={players} />
          <Controls onNewGame={handleNewGame} onCopyLink={handleCopyLink} />
          <p className="text-xs text-slate-500 mt-2">
            Room ID: <span className="font-mono">{roomId ?? "—"}</span>
          </p>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-3xl text-center text-xs text-slate-500 py-2">
        Tip: Share the room link with a friend to play in real-time.
      </footer>
    </main>
  );
}
