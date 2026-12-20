# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev      # next dev on http://localhost:3000
npm run build    # production build (also the de-facto type check)
npm run lint     # eslint (flat config, eslint-config-next)
node scripts/check-lessons.mjs     # replay every /learn lesson line with chess.js (legal moves, exact SAN incl. +/#)
node scripts/check-opponent-intent.mjs  # self-check for app/utils/opponentIntent.ts (threat/intent tags)
node scripts/setup-stockfish.js   # after upgrading the `stockfish` devDependency: copy its lite-single build into public/ (replaces old builds)
```

There is no test suite and no test runner configured.

## Architecture

NextMove.ai is a **fully client-side** Next.js 16 / React 19 chess app. There are no API routes, no server actions and no backend: every page/component is `'use client'`, the chess engine runs in a Web Worker in the browser, and the AI coach calls an OpenAI-compatible LLM provider directly from the browser with the user's own API key (all supported providers allow CORS, so no proxy).

Routes: `app/page.tsx` (landing/dashboard), `app/play/page.tsx` (game), `app/about/page.tsx`, `app/learn/page.tsx` (lesson catalog) + `app/learn/[id]/page.tsx` (`LessonViewer`: step through lines, practice mode, "play the engine from here").

Lessons are static data in `app/learn/lessons/*.ts` (one file per category, Vietnamese), lines written as PGN-like strings with `{comments}` (`lessons/pgn.ts`). English text lives in `lessons/en/*.ts` keyed by lesson id (same lines, same moves, only names/comments translated) and is applied by `localize()`. After editing either run `node scripts/check-lessons.mjs` — it fails on illegal moves, missing translations or translated lines whose moves differ. The landing page passes the chosen `GameConfig` to `/play` via `sessionStorage['gameConfig']`; `/play?mode=quick` starts a default AI game.

`app/components/ChessGame.tsx` is the orchestrator — it composes almost every hook and owns the game loop effects (AI auto-move, post-move analysis, timer switching) and builds the Stockfish context fed to the coach. Most behavioural changes land here. `/play` remounts it via a `key` for every new game.

Core hooks (`app/hooks/`):
- `useChessGame` — wraps a single mutable `chess.js` `Chess` instance kept in `useState`; re-renders are forced with a counter, and `gameState` (incl. verbose `moves`) is derived via `useMemo`. Resign/timeout are tracked separately since chess.js doesn't know about them.
- `useStockfish` — spawns `/stockfish-19-lite-single.js` (Stockfish 19, lite NNUE, single-threaded, no COOP/COEP headers needed) as a Worker and speaks UCI. Searches are **queued**, one at a time, never cancelled by a newer request. `ChessGame` runs **two instances**: `engine` (opponent, with optional `Skill Level`) and `analyzer` (move ratings + coach `getTopLines` MultiPV). Scores follow UCI: **from the side to move**; mate maps to ±100000.
- `useMoveAnalysis` — rates each move from centipawn loss between two analyzer evaluations (before: mover to move; after: flipped). Results are keyed by **ply** (`analyses[ply]`); `MoveHistory` renders `gameState.moves` and looks ratings up by ply. Settings come from the `/play` Settings panel.
- `useAIChat` — chat via `fetch` to `${baseUrl}/chat/completions` (OpenAI format) with tools `drawArrow`/`highlightSquare`/`clearAnnotations`, max 5 tool rounds, last 10 messages as history. Each question carries FEN, legal moves in SAN and `getEngineContext` (Stockfish top lines + last-move verdict). Tool args are untrusted: `isArrowLegal` drops arrows that are not legal for either side. Errors are typed `AIError` codes translated in `AIChatBox`.
- Providers live in `app/utils/aiProviders.ts` (Groq default, Gemini, OpenRouter, Cerebras, Mistral, Custom e.g. Ollama); models are typed in or fetched via `GET /models`, never hardcoded in UI. `app/utils/aiConfig.ts` stores settings and one plain-text key per provider (`localStorage`, or `sessionStorage` when "remember" is off).
- Engine hint (`AnalysisSettings.showBestMove`): on the human's turn `ChessGame` runs `getTopLines` and shows a blue best-move arrow plus `EngineInsights` (best move, top lines, verdict on the human's last move). The same panel shows the opponent's threat (null-move search: `useOpponentThreat` runs the analyzer on the position with the other side to move; red arrow when it gains ≥1 pawn or mates) and what their last move does; `app/utils/opponentIntent.ts` turns moves into rule-based tags (check, capture, fork, pin, attack…), no LLM. `autoCoach` sends `aiAssistant.autoPrompt` to the LLM once per position in assistant mode. Coach arrows are cleared on every move and every new question.
- `useStockfish` returns a **new object every render**: depend on its callbacks (`getTopLines`, `getBestMove`…), never on the object, in effect deps — otherwise effects re-run each render and flood the search queue.
- `useBoardAnnotations`, `useChessTimer`, `useChessSound` — arrows/highlights for `react-chessboard`, clocks with increment, sound effects.

Game modes (`GameMode`): `ai` (vs Stockfish at `aiDepth` + `aiSkill`), `human` (local 2-player), `assistant` (vs AI with the LLM coach), `free` (rule-free board editor, `FreePlayBoard`, which can start an `ai` game from its position via `GameConfig.startFen`; the human takes the side to move). "Random" color is resolved once in `GameModeModal`.

## Conventions

- **i18n**: `app/contexts/LanguageContext.tsx` provides `useTranslation().t('dot.path')` over `app/i18n/{vi,en}.json`. Default language is `vi`. `Translations` is typed from `vi.json`, so add keys to **both** files (vi first). A few strings are still hardcoded English (e.g. the Settings panel).
- **Styling**: Tailwind v4 is imported, but most styling is hand-written class-based CSS in `app/globals.css` (~2700 lines) using CSS variables; light theme is `[data-theme="light"]`, toggled in `Navbar` and persisted as `localStorage['chess-theme']`.
- `public/stockfish-*.{js,wasm}` are vendored engine files committed to git (Vercel does not run the setup script); don't edit them by hand. The full (94MB) and multi-threaded builds were rejected: too large / need cross-origin isolation.
- Path alias `@/*` → repo root (tsconfig), though the code mostly uses relative imports.
