# WasteWise AI — Demo Guide

## Quick Setup (2 minutes)

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Add Gemini API key
# Edit .env.local → replace "your_gemini_api_key_here" with your actual key
# Get free key at: https://aistudio.google.com/app/apikey

# 3. Start the app
npx expo start

# 4. Scan QR with Expo Go app on your phone
#    OR press 'a' for Android emulator / 'w' for web preview
```

---

## Demo Flow (60 seconds)

### Scene 1 — Opening (5s)
App launches → animated green splash screen → Home dashboard

### Scene 2 — Scanning (20s)
1. Tap **"Scan Waste"** button on home screen
2. Camera opens with viewfinder overlay
3. Point at any waste item (or tap gallery icon to pick a photo)
4. Tap **"Analyse Waste"**
5. Loading overlay: *"Analysing your waste…"*

### Scene 3 — AI Result (15s)
Result screen shows:
- Object name + category badge (colour-coded)
- Material type
- Confidence score with animated progress bar
- Step-by-step recycling instructions
- Environmental impact (CO₂ saved, water saved)

### Scene 4 — History & Impact (10s)
- Navigate to **History** tab → see saved scan
- Navigate to **Impact** tab → CO₂ tracker + category chart

### Scene 5 — Language Switch (5s)
- Tap ⚙️ Settings → switch to **Bahasa Indonesia**
- All text updates instantly, no restart

### Scene 6 — Recycling Guide (5s)
- Navigate to **Guide** tab
- Tap any category to expand recycling instructions

---

## Demo Images (recommended items to scan)

| Item | Expected Category | Notes |
|---|---|---|
| Plastic water bottle | ♻️ Recyclable | Clean, label visible |
| Aluminium can | ♻️ Recyclable | Crushed or intact |
| Cardboard box | ♻️ Recyclable | Flatten first |
| Banana peel / food scraps | 🌿 Organic | Good lighting |
| Old phone / laptop | 📱 Electronic | Any angle |
| Fluorescent bulb | ⚠️ Hazardous | Show full bulb |

---

## Fallback: Mock Mode (if API unavailable during demo)

If Gemini API is down or key is unavailable:

```bash
# Add to .env.local:
EXPO_PUBLIC_USE_MOCK=true
```

Mock mode returns realistic pre-built results for demo purposes.  
Mock data covers: Plastic Bottle, Aluminium Can, Cardboard Box, Smartphone, Food Scraps, Fluorescent Bulb.

---

## Troubleshooting

| Issue | Fix |
|---|---|
| "Gemini API key not configured" | Check `.env.local` has correct key (no quotes around value) |
| Camera not working | Check device camera permissions in OS Settings |
| App not loading | Run `npx expo start --clear` to reset cache |
| Slow analysis | Normal on first request; subsequent requests are faster |
| `npm install` fails | Use `npm install --legacy-peer-deps` |
