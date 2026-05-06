# FXBridge — React + Vite

Reduce FX costs by up to 75% on Southern African corridors. Fully responsive React app with live ECB rates via the Frankfurter API.

## Project structure

```
fxbridge/
├─ index.html              # Vite entry HTML (loads /src/main.jsx)
├─ package.json
├─ vite.config.js
├─ vercel.json             # SPA rewrite for Vercel
├─ public/                 # Static assets (favicon, images, etc.)
└─ src/
   ├─ main.jsx             # ReactDOM root
   ├─ App.jsx              # Composes all sections
   ├─ styles.css           # Global, fully responsive styles
   ├─ components/
   │  ├─ Nav.jsx           # Sticky nav + hamburger mobile menu
   │  ├─ Hero.jsx
   │  ├─ Ticker.jsx        # Live FX ticker (fetches Frankfurter on mount)
   │  ├─ HowItWorks.jsx
   │  ├─ FxTool.jsx        # Quote generator (live rates + savings)
   │  ├─ Compare.jsx       # Before/after table
   │  ├─ Liquidity.jsx     # 3-step corridor mapper
   │  ├─ CTA.jsx
   │  └─ Footer.jsx
   ├─ data/
   │  └─ currencies.js     # Currency list, mock SADC rates, spread data
   └─ utils/
      └─ fx.js             # fetchRate(), formatters, in-memory cache
```

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev          # starts on http://localhost:5173
npm run build        # production build into dist/
npm run preview      # preview the production build locally
```

## Deploy to Vercel

The simplest path:

1. Push this folder to a GitHub repo.
2. Go to vercel.com → Add New → Project → import the repo.
3. Vercel auto-detects Vite. Leave defaults:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click Deploy.

The included `vercel.json` makes any path fall back to `index.html` so deep links work.

Alternatively, install the Vercel CLI and run `vercel` from this directory.

## API source

- **ZAR + major pairs** (USD, GBP, EUR, CHF, JPY, AUD, CAD, CNY, NOK, SEK, DKK): live ECB rates via `https://api.frankfurter.app` — free, no key required.
- **All other African currencies** (BWP, ZMW, MZN, NAD, SZL, MWK, ZWL, NGN, GHS, KES, UGX): calibrated market estimates with small jitter, defined in `src/data/currencies.js`. Swap these out for any paid feed when you go to production.
