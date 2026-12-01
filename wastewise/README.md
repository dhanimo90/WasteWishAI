# 🌿 WasteWise AI

> **From Waste Recognition to Intelligent Circular Economy**

WasteWise AI is an AI-powered mobile prototype that uses Google Gemini Vision to identify, classify, and provide recycling guidance for waste items. Scan any waste item with your phone camera and get instant, structured classification — including material type, recyclability, environmental impact, and step-by-step disposal instructions.

Built for the **AI & Technology Hackathon 2026** · Deadline: December 5, 2026.

---

## Features

| Feature | Description |
|---|---|
| 📷 **AI Scanner** | Camera + photo library scan with Gemini 1.5 Flash Vision |
| ♻️ **Waste Classification** | 6 categories: Recyclable, Organic, Hazardous, Residual, Electronic, Unknown |
| 📋 **Recycling Guide** | Step-by-step instructions per material type |
| 🌍 **Impact Dashboard** | Track cumulative CO₂ saved and water conserved |
| 🕐 **Scan History** | Local scan history with full result review |
| 🌐 **Bilingual** | Full English & Bahasa Indonesia support, instant switch |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Mobile Framework | React Native + Expo (managed workflow) |
| Navigation | Expo Router v3 (file-based) |
| AI Vision | Google Gemini 1.5 Flash |
| API Proxy | Expo API Routes (server-side key isolation) |
| Local Storage | AsyncStorage (no backend required) |
| Localisation | i18next + react-i18next |
| Validation | Zod (server-side schema validation) |
| Language | TypeScript (strict mode) |

---

## Quick Start

### Prerequisites
- Node.js 18+
- Expo Go app ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779))
- Gemini API key — free at [aistudio.google.com](https://aistudio.google.com/app/apikey)

### Setup

```bash
# Clone
git clone https://github.com/yourusername/wastewise.git
cd wastewise

# Install
npm install --legacy-peer-deps

# Configure API key
# Edit .env.local:
GEMINI_API_KEY=your_actual_gemini_key_here

# Start
npx expo start
```

Scan the QR code with Expo Go, or press:
- `a` → Android emulator
- `i` → iOS simulator (macOS only)
- `w` → Web browser preview

---

## Project Structure

```
wastewise/
├── app/
│   ├── (tabs)/          # Home, Scanner, Guide, Impact, History
│   ├── api/             # Server-side Gemini proxy (/api/analyze)
│   ├── result.tsx        # AI result detail screen (modal)
│   └── settings.tsx      # Language & data settings (modal)
├── components/
│   ├── ui/              # Badge, Card, ProgressBar, EmptyState, etc.
│   ├── result/          # AnalysisCard, RecyclingSteps, ImpactCard
│   ├── history/         # HistoryItem
│   └── dashboard/       # StatsRow
├── hooks/               # useAnalysis, useImpactStats, useHistory, useLocale
├── context/             # AppContext (history + locale global state)
├── lib/                 # types, constants, storage, gemini, imageUtils, schemas
├── i18n/                # en.json, id.json, i18next config
└── demo/                # DEMO_GUIDE.md
```

---

## Security

- **API key isolation**: `GEMINI_API_KEY` lives only in `.env.local` — never bundled into the client app
- **Server-side proxy**: All Gemini calls go through `/api/analyze` (Expo API Route, runs server-side)
- **Input validation**: Image MIME type and size (10 MB max) checked before forwarding to Gemini
- **Schema validation**: Gemini response validated with Zod before returning to client
- **No PII collected**: No user accounts, no analytics, no data leaves the device except image bytes

---

## Demo

See [`demo/DEMO_GUIDE.md`](./demo/DEMO_GUIDE.md) for the full demo script, recommended scan items, and fallback mock mode instructions.

---

## Hackathon

Solo development with Kiro AI assistance.  
**AI & Technology Hackathon 2026** · December 5, 2026 05:00 GMT+7
