# Tech — WasteWise AI

- Mobile framework: React Native + Expo (managed workflow), TypeScript strict.
- Navigation: Expo Router v3 (file-based routing).
- AI vision: Google Gemini 1.5 Flash, via a server-side Expo API Route
  (`/api/analyze`) so the API key is never bundled into the client.
- Validation: Zod schemas on the proxy response; image MIME + 10 MB cap
  checked before upload.
- Storage: AsyncStorage, local only. No backend, no accounts, no analytics.
- Localisation: i18next + react-i18next, full en.json and id.json.
- Runtime: Node.js 18+, Expo Go for testing.

## Rules

- Never put `GEMINI_API_KEY` in client code or commit `.env.local`.
- Every model response is validated before it reaches the UI.
- Every user-facing string goes through i18next (no hardcoded UI text).
