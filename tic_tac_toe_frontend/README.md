# Ocean Tic Tac Toe (Next.js Frontend)

A modern, responsive web-based Tic Tac Toe UI with real-time two-player gameplay. Styled with the "Ocean Professional" theme (blues, amber accents, subtle gradients, rounded corners, minimalist).

## Features
- Real-time two-player Tic Tac Toe via WebSocket
- Centered board with header, player status, and controls below
- Ocean Professional theme with smooth transitions and subtle gradients
- Responsive design for desktop and mobile

## Quick Start

1) Install dependencies
```bash
npm install
```

2) Configure environment
- Copy `.env.example` to `.env` and set the websocket endpoint:
```
NEXT_PUBLIC_WS_URL=ws://localhost:8080
```

3) Run the dev server
```bash
npm run dev
```

4) Open the app
- Visit http://localhost:3000
- A room is generated automatically via `?room=<id>` in the URL
- Share the URL to let another player join and play in real-time

## Build and Start (standalone container)
```bash
npm run build
npm start
```

## Architecture Overview
- App Router (Next.js 15)
- Components:
  - Header: App title and theme tag
  - Board: 3x3 grid with interaction and hover states
  - StatusBar: Turn indicator, winner/draw status, player assignment, and player count
  - Controls: New Game (reset) and Copy Link
- WebSocket client: `src/lib/wsClient.ts` reads `NEXT_PUBLIC_WS_URL`, reconnects, and provides subscribe/send helpers.

## Public Interfaces
- WebSocket client (src/lib/wsClient.ts)
  - getWS(): returns a singleton client instance
  - subscribe(callback): listen to messages; returns unsubscribe function
  - send(message): send a structured WSMessage to backend
  - close(): close the connection and stop reconnect
- Components:
  - Header, Board, StatusBar, Controls

## Theme
- Theme configuration in `src/theme/theme.ts`
- Global styles and utilities in `src/app/globals.css`
- Colors:
  - Primary: #2563EB
  - Secondary (Amber): #F59E0B
  - Error: #EF4444
  - Background: #f9fafb
  - Surface: #ffffff
  - Text: #111827

## Backend Expectation
The frontend expects a real-time backend WebSocket server at `NEXT_PUBLIC_WS_URL` that understands messages:
- Outgoing: `{ type: "join", roomId }`, `{ type: "move", index }`, `{ type: "reset" }`
- Incoming: `{ type: "assign", symbol }`, `{ type: "players", count }`, `{ type: "state", board, current, winner }`

Winner values can be `"X"`, `"O"`, or `"DRAW"`; board is an array of 9 entries (`"X"`, `"O"`, or `""`).

## License
MIT
