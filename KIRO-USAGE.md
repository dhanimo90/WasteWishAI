# WasteWise AI — Kiro Usage

## How Kiro was used

WasteWise AI was built solo by dhanimo90 with Kiro AI assistance (Kiro IDE),
during the Kiroween 2026 submission period. Kiro helped design the app
structure, the Gemini Vision integration, the bilingual (English / Bahasa
Indonesia) UI, and the scan-history and impact-tracking features.

## What is in `.kiro/`

- `specs/wastewise-ai/` — the feature spec: requirements, design, and tasks
  for the waste scanner app, written in Kiro's spec format.
- `steering/` — product, tech, and structure guidance that shaped the build.
- `hooks/` — automation hooks used during development.
- `settings/` — Kiro agent settings for this project.

## Honest note

This `/.kiro` folder was assembled from the project's README and the built
app in `wastewise/` so the repository shows the spec-driven workflow Kiro was
used for. The app itself (React Native + Expo, Gemini Vision) was built by
dani on their own machine with Kiro; the Kiro CLI was not run in AMI's
environment, and no Kiro CLI command output is claimed here.
