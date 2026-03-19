# SEARN — Smart Emergency Accident Response Network

## Full System Prompt

```
Build a professional, scalable, mobile-first + desktop-responsive emergency
response web application called SEARN.

DESIGN PHILOSOPHY:
  - Minimal, clinical UI — white base, single teal (#00897B) accent
  - Emergency states use red (#C62828) ONLY — never decorative
  - Every pixel must justify itself — if it doesn't communicate, remove it
  - Designed for high-stress, low-light, gloved-hand real-world use
  - Desktop: sidebar navigation + two-column content layout
  - Mobile: bottom tab navigation + single-column stacked layout

COLOUR TOKENS (strict — do not add more):
  --c-primary:    #00897B   teal   — actions, active states, primary CTA
  --c-danger:     #C62828   red    — emergency alerts and critical events ONLY
  --c-warning:    #E65100   orange — major severity, secondary urgency
  --c-success:    #2E7D32   green  — available, ready, confirmed states
  --c-info:       #1565C0   blue   — informational, hospital branding

TYPOGRAPHY:
  Display + UI: DM Sans (Google Fonts)
  Monospace:    DM Mono — IDs, codes, numeric readouts only
  Heading:  700–800 weight
  Body:     400 weight
  Labels:   600 weight, uppercase, letter-spacing 0.6px

SCREENS (7):
  1. Login          — credentials + language selector (EN/TA/HI)
  2. Role Select    — 4 roles: Ambulance Driver, Hospital, NGO, Citizen
  3. Verification   — driver details, license, GPS permission
  4. Ambulance      — map, alert card + 10s countdown, dispatch score
  5. Map Navigate   — dark full-screen map, colour-coded routes, ETA panel
  6. Hospital       — incoming patients, bed status, staff list
  7. NGO            — stats, incident, fundraiser, volunteer tracker

FUNCTIONAL REQUIREMENTS:
  - 10-second countdown auto-dispatch timer
  - Accept / Decline / Voice Accept buttons
  - AI Priority Score (5 weighted bars: severity, distance, availability, traffic, hospital capacity)
  - Notification lock (event locked once accepted)
  - Route types: green=fastest, orange=alternate, red=traffic congestion
  - Real-time ETA, speed, distance readouts
  - Role-based navigation (bottom nav mobile, sidebar desktop)
  - Toast notification system for all user actions
  - i18n: English, Tamil (தமிழ்), Hindi (हिंदी)
  - Web Speech API for voice recognition (Tamil/Hindi/English)

SCALABILITY:
  - CSS custom properties for all design tokens (one file to retheme)
  - Component-based JS modules (router.js, timer.js, data.js, lang.js)
  - Data layer separated from UI — swap data.js with real API
  - EventBus / hook pattern for screen lifecycle
  - BEM-inspired CSS class naming
  - Zero build step — open index.html in any browser
  - All strings externalised in lang.js for full i18n

RESPONSIVE BREAKPOINTS:
  Mobile:  < 768px  — bottom nav, single column, full-width map
  Tablet:  768–1023px — sidebar visible, 2-col grids
  Desktop: ≥ 1024px  — wider padding, 4-col stat grids

PRODUCTION INTEGRATION:
  - Replace SVG maps → Google Maps JS API v3
  - Replace data.js → REST + WebSocket endpoints
  - Add Firebase Realtime DB for live dispatch sync
  - Push via Firebase Cloud Messaging
  - JWT auth in sessionStorage
```

---

## File Structure

```
SEARN/
├── index.html          Entry point — full shell with all 7 screens
├── README.md           This file
├── css/
│   ├── tokens.css      All design tokens (colours, spacing, typography)
│   ├── base.css        Reset, typography utilities, animations
│   ├── components.css  Reusable UI: cards, buttons, badges, forms
│   └── screens.css     Screen layouts + responsive breakpoints
└── js/
    ├── lang.js         i18n strings: English, Tamil, Hindi
    ├── data.js         Mock data layer (replace with API)
    ├── router.js       Screen navigation state machine
    ├── timer.js        Countdown, auto-dispatch, voice recognition
    └── app.js          App entry — event wiring and init
```

## Quick Start

```bash
# Option 1: Just open it
open SEARN/index.html

# Option 2: Local server (recommended)
cd SEARN
python3 -m http.server 8080
# → http://localhost:8080

# Option 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

## Flow

Login → Select Role → (Optional: Verify) → Dashboard

- **Ambulance Driver** → Ambulance Dashboard → Full Map
- **Hospital Staff**  → Hospital Dashboard
- **NGO Volunteer**   → NGO Dashboard
- **Citizen**         → Ambulance Dashboard (report mode)

## Severity Levels

| Level   | Score | Colour  | Trigger                        |
|---------|-------|---------|--------------------------------|
| MINOR   | 1     | Neutral | Fender bender, no injuries     |
| MAJOR   | 3     | Orange  | Multi-vehicle, injuries        |
| EXTREME | 5     | Red     | Fire, fatalities, mass casualty|

## Dispatch Priority Formula

```
Priority Score = Severity(5) + Distance(5) + Availability(5) + Traffic(5) + HospCap(5)
Max Score = 25
```
