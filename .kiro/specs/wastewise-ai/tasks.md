# Tasks — WasteWise AI

- [x] 1. Scaffold the Expo app
  - [x] 1.1 Initialise React Native + Expo (managed workflow) with TypeScript strict mode
  - [x] 1.2 Set up Expo Router v3 file-based navigation with 5 tabs: Home, Scanner, Guide, Impact, History
  - [x] 1.3 Add i18next with full English and Bahasa Indonesia bundles

- [x] 2. Build the scanner
  - [x] 2.1 Camera + photo library picker in the Scanner tab
  - [x] 2.2 Validate image MIME type and 10 MB size cap before sending
  - [x] 2.3 Show loading, result, and error states

- [x] 3. Build the Gemini proxy
  - [x] 3.1 Expo API Route `/api/analyze` holding `GEMINI_API_KEY` server-side
  - [x] 3.2 Call Gemini 1.5 Flash Vision with a structured classification prompt
  - [x] 3.3 Validate the model response with Zod before returning it

- [x] 4. Build the result view
  - [x] 4.1 AnalysisCard: material, category badge, recyclability
  - [x] 4.2 RecyclingSteps: ordered disposal instructions, hazard warning first when hazardous
  - [x] 4.3 ImpactCard: CO₂ and water figures for the item

- [x] 5. Build history and impact
  - [x] 5.1 Save every completed scan to AsyncStorage with its full result
  - [x] 5.2 History list with full result review
  - [x] 5.3 Impact dashboard deriving cumulative CO₂ saved and water conserved

- [x] 6. Polish and demo
  - [x] 6.1 Settings modal: language switch, data settings
  - [x] 6.2 Empty states for history and dashboard
  - [x] 6.3 Demo guide with recommended scan items and mock mode fallback
  - [x] 6.4 README, LICENSE, and `/.kiro` documentation for the submission
