# Requirements — WasteWise AI

## Introduction

WasteWise AI is an AI-powered mobile prototype that helps people recycle
correctly. The user points their phone camera at any waste item; Google
Gemini Vision identifies it and returns a structured classification —
material type, recyclability, environmental impact, and step-by-step disposal
instructions. The app is bilingual (English / Bahasa Indonesia) and works
with a free Gemini API key.

## Requirements

### Requirement 1: AI waste scanning

**User Story:** As a person holding a piece of waste, I want to scan it with
my phone camera, so I know what it is and how to dispose of it correctly.

#### Acceptance Criteria

1. WHEN the user opens the scanner and takes or picks a photo, THE app SHALL
   send the image to the Gemini Vision model and show a result.
2. WHEN the model answers, THE result SHALL include material type, one of 6
   categories (Recyclable, Organic, Hazardous, Residual, Electronic,
   Unknown), recyclability, environmental impact, and disposal steps.
3. WHEN the image is larger than 10 MB or not an image, THE app SHALL reject
   it before sending and explain why.

### Requirement 2: Recycling guide

**User Story:** As a user who just scanned an item, I want clear
step-by-step recycling instructions, so I can act on the result immediately.

#### Acceptance Criteria

1. WHEN a result is shown, THE app SHALL list disposal steps in order.
2. WHEN the item is hazardous, THE result SHALL warn the user and give the
   safe handling steps first.

### Requirement 3: Impact dashboard

**User Story:** As a regular user, I want to see my cumulative environmental
impact, so I stay motivated to keep sorting waste.

#### Acceptance Criteria

1. WHEN scans are saved, THE dashboard SHALL show cumulative CO₂ saved and
   water conserved.
2. WHEN there are no scans yet, THE dashboard SHALL show an empty state, not
   zeros presented as achievements.

### Requirement 4: Scan history

**User Story:** As a user, I want to review my past scans, so I can check
what I recycled before.

#### Acceptance Criteria

1. WHEN a scan completes, THE app SHALL save it locally with its full result.
2. WHEN the user opens history, THE app SHALL list past scans and open any
   of them in full detail.

### Requirement 5: Bilingual UI

**User Story:** As an Indonesian user, I want the whole app in Bahasa
Indonesia, so I can use it without translating in my head.

#### Acceptance Criteria

1. WHEN the user switches language, THE entire UI SHALL switch between
   English and Bahasa Indonesia instantly.
2. WHEN the language is switched, THE saved scans and settings SHALL be kept.

### Requirement 6: Privacy and API key safety

**User Story:** As a user, I want my API key and photos handled safely, so
nothing sensitive leaks.

#### Acceptance Criteria

1. WHEN the app calls Gemini, THE API key SHALL stay server-side (Expo API
   Route proxy) and never be bundled into the client.
2. WHEN a response arrives, THE app SHALL validate it against a schema
   before showing it.
3. WHEN the user scans, NO personal data, account, or analytics SHALL leave
   the device except the image bytes sent for analysis.
