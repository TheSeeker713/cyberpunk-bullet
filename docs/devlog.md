# Devlog — Cyberpunk Bullet Journal

Date: 2025-12-16

## Summary
This devlog documents the initial scaffold and development work to create the Cyberpunk Bullet Journal — a small Next.js 16 + React 19 + Tailwind app that mimics a simple HTML prototype in a scalable app structure.

---

## Commits & Timeline
- 2025-12-16 — `61aaf42` — Initial commit from Create Next App

---

## Development notes (2025-12-16)
- Scaffolded a new Next.js app in the `cyberpunk-bullet` subfolder using:

  npx create-next-app@latest cyberpunk-bullet --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm

- Installed packages:
  - `lucide-react` (icons)
  - `clsx` and `tailwind-merge` (utility for className merging)

- Created folders:
  - `components/ui/` (UI components)
  - `lib/` (utilities)

- Global styles & theme:
  - Updated `app/globals.css` with Cyberpunk variables: `--bg-dark`, `--accent`, `--glass` and a `pan-grid` keyframes animation for a 40px grid.
  - Applied animated grid on `body` and added a `.glass` utility class for glassmorphism styling.
  - Added `tailwind.config.ts` extending `colors` and `animation` for the pan-grid.

- Utility components:
  - `lib/utils.ts`: `cn()` helper using `clsx` + `tailwind-merge`.
  - `components/ui/NoteCard.tsx`: Glassmorphism card with `Check` and `Trash2` icons from `lucide-react`.

- Main application logic (`app/page.tsx`):
  - Implemented as a client component (`"use client"`).
  - Notes state with types and localStorage persistence.
  - Features: `addNote`, `toggleNote`, `deleteNote`, `purgeAll`.
  - Input supports Enter key to add notes.

- Linting / Fixes:
  - Resolved an ESLint warning about calling `setState` inside an effect by switching to a lazy state initializer for `notes`.

- Build / Verification:
  - `npm run build` completed successfully; pages prerendered as static.

---

## Next steps (suggested)
- Add styling polish and animations for notes and controls.
- Add accessibility improvements (focus states, ARIA attributes, keyboard flows).
- Add unit/integration tests (Jest/Testing Library or Playwright/E2E).
- Add optional remote persistence (API or Supabase/Firebase).

---

*Generated automatically during the development session on 2025-12-16.*
