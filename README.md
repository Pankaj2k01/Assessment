# XLChess Hero Assessment

A production-ready Next.js implementation of the XLChess homepage hero section for the Stage 2 Full-Stack Web Developer assessment.

Live reference used for the work: [https://www.xlchess.com](https://www.xlchess.com)

## Run Locally

```bash
npm install
npm run dev
```

Local URL:

```text
http://127.0.0.1:3693
```

Production check:

```bash
npm run lint
npm run build
npm run start
```

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- CSS with component-oriented class naming
- ESLint with Next.js core web vitals rules

## Architecture

```text
app/
  layout.tsx       App metadata, viewport, skip link, root shell
  page.tsx         Home route
  globals.css      Responsive hero styling and motion rules

components/
  hero/
    Hero.tsx       Hero composition, copy, CTA, visual layout
    Logo.tsx       Brand logo
    ChessBoard.tsx Data-driven board/card visual
```

## Improvements Made

- Converted the project from a simple Vite prototype into a Next.js App Router application.
- Matched the live XLChess hero copy order more closely: logo, headline, supporting line, description, CTA, and board visual.
- Built the chess board as a data-driven React component instead of using a static screenshot. This keeps it sharp at every size and easier to maintain.
- Added autoplay chess-piece movement inspired by the live XLChess hero, including smooth square-to-square transitions and latest-move highlighting.
- Added semantic landmarks, a skip link, keyboard focus states, descriptive ARIA labels, and reduced-motion support.
- Tuned the layout for desktop and mobile so the hero has no horizontal overflow and the CTA remains easy to tap.
- Used typed components and a small file structure that mirrors the engineering style of a larger production Next.js codebase.
- Kept the implementation focused on the requested hero section, avoiding unrelated page sections.

## Verification

Completed checks:

```bash
npm run lint
npm run build
```

Browser checks completed:

- Desktop viewport
- Mobile viewport
- Image loading
- No horizontal overflow
- CTA and board framing

## Deployment

Recommended deployment target: Vercel.

Build command:

```bash
npm run build
```

Start command:

```bash
npm run start
```
