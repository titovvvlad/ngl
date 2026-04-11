# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

NetGrowthLab — Russian-language B2B lead generation landing page. Single-page marketing site with built-in analytics, A/B testing, lead capture (AmoCRM + Telegram notifications), and Yandex Metrika integration.

## Commands

All commands run from `landing/`:

```bash
cd landing
npm run dev      # dev server on :3000
npm run build    # production build
npm start        # production server on :3000
```

Docker (from repo root):
```bash
docker compose up --build    # builds and runs on 127.0.0.1:3001
```

Visual audit screenshots (requires running site on :3001):
```bash
cd audit && node screenshot.js
```

No test runner or linter is configured.

## Architecture

### Monorepo Layout

- `landing/` — Next.js 16 app (App Router, React 19, Tailwind CSS v4, TypeScript)
- `audit/` — Playwright screenshot tool for visual audits of all 17 landing sections across mobile/tablet/desktop

### Landing Page Structure

`landing/app/page.tsx` composes 17+ sections. Hero, SocialProofBar, PainSection are eagerly loaded; everything else uses `next/dynamic` for code splitting.

### Key Directories

- `app/components/` — section-level components (Hero, PricingSection, FAQ, etc.)
- `app/components/ui/` — shared UI primitives (CTAModal, MagneticButton, SlotNumber, CursorGlow, TiltCard, analytics client, submitLead helper, ABTest wrapper)
- `app/api/` — four API routes:
  - `lead/` — POST: saves lead to SQLite, pushes to AmoCRM, sends Telegram notification. GET: retries unsent TG messages (protected by ANALYTICS_KEY)
  - `analytics/` — POST: ingests session/event data. GET: dashboard queries (protected by ANALYTICS_KEY)
  - `metrika/` — proxy to Yandex Metrika Reporting API
  - `ym-fallback/` — beacon fallback when Yandex Metrika JS is adblocked
- `lib/` — server-side modules:
  - `analytics-db.ts` — better-sqlite3 wrapper, sessions/events/leads tables, WAL mode, stored in `data/analytics.db`
  - `metrika.ts` — Yandex Metrika API client
  - `ab.ts` — client-side A/B testing engine (localStorage-based, deterministic hashing)

### Data Flow

1. Client-side analytics (`ui/analytics.ts`) batches events → POST `/api/analytics` → SQLite
2. Lead forms (`ui/submitLead.ts`) → POST `/api/lead` → SQLite (always) → AmoCRM + Telegram (async, non-blocking)
3. AmoCRM OAuth tokens auto-refresh and cache to `.amo-tokens.json`
4. Unsent Telegram notifications auto-retry on startup and via GET `/api/lead?action=retry`

### Environment Variables

All configured in `docker-compose.yml`:
- `AMO_*` — AmoCRM OAuth credentials and pipeline config
- `TG_BOT_TOKEN`, `TG_CHAT_IDS` — Telegram notification bot
- `YM_TOKEN`, `YM_COUNTER_ID` — Yandex Metrika API access
- `ANALYTICS_KEY` — protects admin GET endpoints

### Styling

Tailwind CSS v4 via `@tailwindcss/postcss`. Global styles in `app/globals.css`. Font: Montserrat (via `next/font/google`). Language: Russian (`lang="ru"`).

### Database

SQLite via better-sqlite3 (marked as `serverExternalPackages` in next.config.ts). Data persisted in Docker volume `analytics-data` mounted at `/app/data`. Tables: sessions, events, leads.
