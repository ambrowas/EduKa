# AGENTS.md

## Repo notes
- This repo is a Vite + React + Electron demo for Edu.K.
- UI code lives under `src/renderer`.
- Views are in `src/renderer/views` and shared components are in `src/renderer/components`.
- Mock data is in `src/renderer/constants.ts` with types in `src/renderer/types.ts`.
- Styles live in `src/renderer/index.css` and inline utility classes.

## Data demo
- SQL assets for the demo schema live in `db/`.
- Use PostgreSQL syntax and keep demo data small and deterministic.

## Run
- `npm run dev` for the web UI.
- `npm run electron:dev` for the desktop app.
