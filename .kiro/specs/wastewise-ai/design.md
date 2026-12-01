# Design — WasteWise AI

## Overview

WasteWise AI is a React Native + Expo (managed workflow) mobile app with
file-based routing (Expo Router v3). The camera/photo-library scan goes
through a server-side Expo API Route (`/api/analyze`) that calls Google
Gemini 1.5 Flash Vision with the user's API key, validates the response
with Zod, and returns structured JSON to the client. All state (scan
history, locale, impact stats) lives locally in AsyncStorage — no backend
and no accounts.

## Architecture

- `app/(tabs)/` — Home, Scanner, Guide, Impact, History tabs.
- `app/api/analyze` — server-side Gemini proxy; holds `GEMINI_API_KEY`.
- `app/result.tsx`, `app/settings.tsx` — result detail and settings modals.
- `components/ui/` — Badge, Card, ProgressBar, EmptyState.
- `components/result/` — AnalysisCard, RecyclingSteps, ImpactCard.
- `components/history/` — HistoryItem. `components/dashboard/` — StatsRow.
- `hooks/` — useAnalysis, useImpactStats, useHistory, useLocale.
- `context/` — AppContext (history + locale global state).
- `lib/` — types, constants, storage, gemini, imageUtils, schemas.
- `i18n/` — en.json, id.json, i18next config.
- `demo/` — DEMO_GUIDE.md with the demo script and fallback mock mode.

## Data model

- Scan: `{ id, imageUri, material, category, recyclable, impact, steps[],
  createdAt }`. Category is one of: Recyclable, Organic, Hazardous,
  Residual, Electronic, Unknown.
- Impact stats are derived from saved scans (CO₂ saved, water conserved).

## Key decisions

- Gemini 1.5 Flash Vision: fast and cheap enough for a free-tier key, and
  its structured output fits the classification schema.
- Server-side proxy: the API key never ships in the client bundle.
- Zod validation on the proxy response: a malformed model answer never
  reaches the UI.
- AsyncStorage: the app works fully offline except for the analysis call
  itself; history and settings survive restarts.
- i18next with full en/id bundles: every string is localised, so the
  language switch is instant and complete.

## Testing

- Manual scan flow on Expo Go (Android + iOS) with real waste items.
- Mock mode in `demo/DEMO_GUIDE.md` for judging without a Gemini key.
- Image validation: MIME type and 10 MB size cap checked before upload.
