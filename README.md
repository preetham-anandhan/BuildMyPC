# BuildMyPC AI 🖥️

An AI-powered PC build generator. Enter your budget and preferences — GPT-4o instantly recommends the best compatible components with real FPS estimates, performance scores, and a full price breakdown.

**Live demo:** [See Demo](http://localhost:5173/demo) (click "See Demo" on the landing page — no API key needed)

---

## Screenshots

> Landing page → Build form → AI-generated results with charts, FPS cards, and performance scores.

---

## Features

- 🤖 **AI Build Generation** — GPT-4o selects optimal components for your budget and purpose
- 🌍 **Multi-Currency** — INR ₹, USD $, EUR € with market-accurate pricing
- 🎮 **FPS Estimates** — 8 games × 3 resolutions (1080p / 1440p / 4K) with animated cards
- 📊 **Performance Scores** — Gaming, Programming, Editing, Future-Proof, Value
- 🥧 **Price Breakdown** — Interactive pie chart showing spend per component
- ⚖️ **Compare Mode** — Generate a second build and compare side by side
- 💾 **Save & Export** — Local storage, PDF download, copy to clipboard, share URL
- 🌑 **Dark Mode** — Glassmorphism UI with Framer Motion animations
- 📱 **Responsive** — Desktop, tablet, and mobile

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Animations | Framer Motion |
| Icons / Charts | Lucide React, Recharts |
| Backend | Node.js, Express, TypeScript |
| AI | OpenAI GPT-4o (model is configurable) |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |

---

## Project Structure

```
buildmypc-ai/
├── client/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/           # Button, Card, Navbar, ProgressBar…
│   │   │   ├── landing/      # Hero, Features, FloatingCard
│   │   │   ├── form/         # BuildForm with all inputs
│   │   │   └── results/      # ComponentCard, FPSSection, PriceBreakdown…
│   │   ├── pages/            # LandingPage, BuildPage, ResultsPage…
│   │   ├── store/            # Global state (buildStore.ts)
│   │   ├── utils/            # api.ts, formatters.ts
│   │   └── types/            # TypeScript types
│   ├── .env.example
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── server/                   # Express backend
│   ├── src/
│   │   ├── routes/           # POST /api/generate-build
│   │   ├── openai.ts         # OpenAI client + error handling
│   │   ├── prompt.ts         # AI prompt builder
│   │   └── index.ts          # Express server entry
│   └── .env.example
│
├── shared/                   # Shared TypeScript types
├── .gitignore
└── README.md
```

---

## Local Development

### Prerequisites

- Node.js 18 or higher
- An OpenAI API key with credits — get one at [platform.openai.com](https://platform.openai.com)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/buildmypc-ai.git
cd buildmypc-ai
```

### 2. Install dependencies

```bash
# Install in each package
cd client && npm install && cd ..
cd server && npm install && cd ..
```

### 3. Set up environment variables

**Server** — copy the example and fill in your key:

```bash
cp server/.env.example server/.env
```

Open `server/.env` and set:

```env
OPENAI_API_KEY=sk-...your-real-key-here...
OPENAI_MODEL=gpt-4o
PORT=3001
ALLOWED_ORIGINS=http://localhost:5173
NODE_ENV=development
```

**Client** — the default works in development (Vite proxies to the server automatically):

```bash
cp client/.env.example client/.env
```

Leave `VITE_API_URL` empty in the `.env` file for local dev.

### 4. Run both servers

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
# Running on http://localhost:3001
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
# Open http://localhost:5173
```

### 5. Try the demo (no API key needed)

Click **"See Demo"** on the landing page to load a pre-built example instantly.

---

## Deployment

### Backend → Render (free tier works)

1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Set these options:
   - **Root Directory:** `server`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Node Version:** 18
5. Add Environment Variables in the Render dashboard:

   | Key | Value |
   |-----|-------|
   | `OPENAI_API_KEY` | `sk-...your-key...` |
   | `OPENAI_MODEL` | `gpt-4o` |
   | `PORT` | `10000` |
   | `ALLOWED_ORIGINS` | `https://your-app.vercel.app` |
   | `NODE_ENV` | `production` |

6. Click **Deploy**. Copy the URL Render gives you (e.g. `https://buildmypc-ai.onrender.com`)

### Frontend → Vercel (free tier)

1. Go to [vercel.com](https://vercel.com) → **New Project**
2. Import your GitHub repo
3. Set these options:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variable:

   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://buildmypc-ai.onrender.com` ← your Render URL |

5. Click **Deploy**

> ✅ Deploy the **backend first**, then copy its URL into the Vercel env variable.

---

## Environment Variables Reference

### Server (`server/.env`)

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `OPENAI_API_KEY` | ✅ Yes | — | Your OpenAI API key |
| `OPENAI_MODEL` | No | `gpt-4o` | Model name — can use `gpt-4-turbo` or `gpt-3.5-turbo` |
| `OPENAI_BASE_URL` | No | OpenAI default | Override for alternative providers |
| `PORT` | No | `3001` | Port the server listens on |
| `ALLOWED_ORIGINS` | No | all | Comma-separated list of allowed CORS origins |
| `NODE_ENV` | No | `development` | `development` or `production` |

### Client (`client/.env`)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | No (dev) | Your backend URL. Leave empty locally — Vite proxies automatically. In production set to your Render URL. |

---

## Common Issues

**Build generation fails / "quota exceeded"**
Your OpenAI API key has no credits. Go to [platform.openai.com/settings/billing](https://platform.openai.com/settings/billing) and add a payment method. Free-tier keys have a $0 quota.

**CORS error in browser console**
The `ALLOWED_ORIGINS` on your Render backend must include your exact Vercel URL (no trailing slash).

**Render service sleeps after inactivity**
Render free tier spins down after 15 minutes of no traffic. The first request after sleep takes ~30 seconds. Upgrade to a paid instance or use [UptimeRobot](https://uptimerobot.com) to ping it every 10 minutes.

**Vite dev server can't reach the backend**
Make sure the backend is running on port 3001 before starting the frontend. The `vite.config.ts` proxies `/api` → `localhost:3001`.

---

## API

### `POST /api/generate-build`

```json
{
  "formData": {
    "budget": 80000,
    "currency": "INR",
    "primaryPurpose": "Gaming",
    "gamingResolution": "1440p",
    "targetFPS": 144,
    "brandPreference": "No Preference",
    "wifiRequired": true,
    "rgbPreference": "Moderate",
    "futureUpgradeFriendly": true,
    "compactBuild": false
  }
}
```

Returns a full `PCBuild` object with components, FPS estimates, performance scores, upgrade suggestions, and AI reasoning.

### `GET /health`

Returns `{ "status": "ok" }` — useful for uptime monitoring.

---

## License

MIT — free to use, modify, and deploy.
