# CivicHero AI — Smart Civic Issue Reporting Platform

Premium React frontend for AI-powered civic issue reporting. Citizens snap a photo, our AI detects the issue, routes it to the correct department, and tracks resolution end-to-end.

## Highlights

- Landing, Auth (login, signup, OTP, forgot password), Dashboard, AI Report flow, Live City Map, Analytics, Leaderboard, Notifications, Profile, Settings
- OpenCV-style AI detection simulation with confidence, severity, department routing
- Framer Motion animations, glassmorphism, soft shadows, Arial-first typography
- Full light & dark mode with system preference
- Fully responsive (mobile / tablet / desktop)
- Accessible: semantic HTML, ARIA labels, keyboard focus rings, reduced-motion friendly
- Recharts data visualization (area, line, bar, pie, radar)
- All data is dummy JSON — no backend required

## Tech

- React 19 + TanStack Start (file-based routing, SSR)
- Tailwind CSS v4 (design tokens, semantic colors, oklch)
- Framer Motion, Recharts, Lucide icons

## Run locally

```bash
bun install
bun run dev
```

Then open http://localhost:8080.

## Build

```bash
bun run build
```

## Routes

| Path | Description |
| --- | --- |
| `/` | Landing page |
| `/login` `/signup` `/forgot` | Auth flows |
| `/dashboard` | Citizen dashboard |
| `/report` | AI report flow |
| `/map` | Live city map |
| `/analytics` | City analytics |
| `/leaderboard` | Rewards & ranking |
| `/notifications` | Notification center |
| `/profile` `/settings` | Profile & preferences |

## Project structure

```
src/
  components/   Reusable UI (Navbar, Footer, ui-kit)
  lib/          Theme, dummy data, utils
  routes/       File-based routes
  styles.css    Design system tokens
```

Built for a frontend UI/UX design competition. © 2026 CivicHero AI.
