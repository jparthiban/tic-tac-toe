# Tic Tac Toe — Premium Edition

A modern, animated, fully client-side Tic Tac Toe built with React + Vite + Framer Motion. No backend, no database, no APIs — everything runs in the browser and scores persist via `localStorage`.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Controls

- Click a square, or press **1–9** on your keyboard (numbered left-to-right, top-to-bottom).
- **R** — restart the round.
- **U** — undo the last move.

## Features

- 2-player and vs-CPU (easy AI) modes, random starting player each round
- Custom player names + emoji marks
- Winner / draw detection with an animated neon "strike" line
- Undo, full move history with jump-to-move
- Scoreboard + best win-streak, both saved to localStorage
- Dark/light theme toggle
- Synthesized sound effects (Web Audio API — no audio files needed)
- Confetti + modal celebration on round end
- Fully responsive, keyboard accessible
