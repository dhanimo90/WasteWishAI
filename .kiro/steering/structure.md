# Structure — WasteWise AI

```
wastewise/
├── app/
│   ├── (tabs)/          # Home, Scanner, Guide, Impact, History
│   ├── api/             # Server-side Gemini proxy (/api/analyze)
│   ├── result.tsx       # AI result detail screen (modal)
│   └── settings.tsx     # Language & data settings (modal)
├── components/
│   ├── ui/              # Badge, Card, ProgressBar, EmptyState
│   ├── result/          # AnalysisCard, RecyclingSteps, ImpactCard
│   ├── history/         # HistoryItem
│   └── dashboard/       # StatsRow
├── hooks/               # useAnalysis, useImpactStats, useHistory, useLocale
├── context/             # AppContext (history + locale global state)
├── lib/                 # types, constants, storage, gemini, imageUtils, schemas
├── i18n/                # en.json, id.json, i18next config
└── demo/                # DEMO_GUIDE.md
```

Repo root also holds: `LICENSE` (MIT), `KIRO-USAGE.md`, and `.kiro/`
(specs, steering, hooks, settings). The `wastewise/` folder is the app;
the repo root is the submission.
