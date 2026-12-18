# BuildMyPC AI

An AI-powered PC build generator. Enter your budget, currency, workload, and preferences to generate a compatible 8-part PC component list with estimated game FPS, workload performance scores, price breakdown charts, side-by-side build comparison, and save/export tools.

A built-in `/demo` route loads a sample INR build directly in the browser without requiring an OpenAI API key.

---

## Features

- **AI Build Generation:** Uses OpenAI Chat Completions (JSON mode, `gpt-4o` by default) to recommend 8 required components (`CPU`, `GPU`, `Motherboard`, `RAM`, `Storage`, `PSU`, `Cabinet`, `CPU Cooler`).
- **Multi-Currency Support:** Supports `INR`, `USD`, and `EUR` with server-side minimum budget validation (`INR 20000`, `USD 300`, `EUR 280`).
- **Workload and Preference Controls:** Supports primary purpose (`Gaming`, `Streaming`, `Programming`, `Video Editing`, `AI / Machine Learning`, `General Use`), gaming resolution (`1080p`, `1440p`, `4K`), target FPS (`60`, `120`, `144`, `240`), brand preference, RGB preference, Wi-Fi requirement, upgrade-friendly option, and compact build toggle.
- **FPS Estimates:** Displays estimated frame rates for 8 games across `1080p`, `1440p`, and `4K`.
- **Performance Scores and Price Breakdown:** Visualizes workload scores and per-component spend with Recharts.
- **Compare Mode:** Generates a second build at an alternative budget for side-by-side comparison.
- **Save and Export:** Saves builds in `localStorage` (`buildmypc_saved_builds`), exports builds to PDF (`jspdf` + `html2canvas`), copies build text to clipboard, and copies shareable URLs.
- **API Rate Limiting:** Protects `/api` endpoints with `express-rate-limit` (10 requests per minute per IP) alongside `helmet` and `cors`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router 6 |
| Animations & UI | Framer Motion, Lucide React, Recharts |
| Export | `jspdf`, `html2canvas` |
| Backend | Node.js, Express, TypeScript, Zod, Helmet, `express-rate-limit` |
| AI | OpenAI SDK (`gpt-4o` default, configurable via `OPENAI_MODEL`) |
| Monorepo | npm workspaces (`client`, `server`, `shared`) |
| Deployment | Vercel (`client/vercel.json`), Render (`server/render.yaml`) |

---

## Project Structure

```text
BuildMyPC/
├── .gitignore
├── README.md
├── package.json                  # npm workspaces root scripts
├── package-lock.json
├── client/                       # React + TypeScript + Vite frontend
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── vercel.json
│   ├── vite.config.ts
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── App.tsx
│       ├── index.css
│       ├── main.tsx
│       ├── vite-env.d.ts
│       ├── components/
│       │   ├── form/BuildForm.tsx
│       │   ├── landing/{FeaturesSection.tsx, FloatingCard.tsx, HeroSection.tsx}
│       │   ├── results/{AIExplanation.tsx, CompareMode.tsx, ComponentCard.tsx, ComponentsGrid.tsx, FPSSection.tsx, PerformanceMeter.tsx, PriceBreakdown.tsx, SaveExport.tsx}
│       │   └── ui/{Badge.tsx, Button.tsx, Card.tsx, Navbar.tsx, ProgressBar.tsx, Tooltip.tsx}
│       ├── pages/{BuildPage.tsx, DemoPage.tsx, LandingPage.tsx, ResultsPage.tsx, SavedBuildsPage.tsx}
│       ├── store/buildStore.ts
│       ├── types/index.ts
│       └── utils/{api.ts, formatters.ts}
├── server/                       # Express + TypeScript backend
│   ├── .env.example
│   ├── package.json
│   ├── render.yaml
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts              # Express app, rate limiter, GET /health
│       ├── openai.ts             # OpenAI client and error handling
│       ├── prompt.ts             # System/user prompt builder
│       ├── types.ts
│       └── routes/generate.ts    # POST /api/generate-build
└── shared/                       # Shared TypeScript interfaces (@buildmypc/shared)
    ├── package.json
    ├── tsconfig.json
    └── src/index.ts
```

---

## Frontend Routes

| Route | Page | Description |
|---|---|---|
| `/` | `LandingPage` | Overview, feature highlights, and workflow |
| `/build` | `BuildPage` | Interactive PC build configuration form |
| `/results` | `ResultsPage` | Generated parts list, charts, FPS estimates, and export tools |
| `/saved` | `SavedBuildsPage` | Manage builds saved in `localStorage` |
| `/demo` | `DemoPage` | Loads a sample build into `/results` without an API key |

---

## Local Development

### Prerequisites

- Node.js 18 or higher and npm
- An OpenAI API key (`OPENAI_API_KEY`) for live build generation (optional if using `/demo`)

### 1. Install Dependencies

From the repository root:

```bash
npm run install:all
```

### 2. Configure Environment Variables

**Server:**
- Windows (PowerShell): `Copy-Item server\.env.example server\.env`
- macOS / Linux: `cp server/.env.example server/.env`

Set `OPENAI_API_KEY` inside `server/.env`.

**Client:**
- Windows (PowerShell): `Copy-Item client\.env.example client\.env`
- macOS / Linux: `cp client/.env.example client/.env`

Note: `client/.env.example` contains `VITE_API_URL=https://your-backend.onrender.com` for production. For local development, clear `VITE_API_URL` (set `VITE_API_URL=`) or set `VITE_API_URL=http://localhost:3001` so requests go to your local backend via Vite's `/api` proxy.

### 3. Run Locally

Run both frontend (`http://localhost:5173`) and backend (`http://localhost:3001`) together from the root:

```bash
npm run dev
```

Or run them in separate terminals:

```bash
# Terminal 1 - Backend
npm run dev --workspace=server

# Terminal 2 - Frontend
npm run dev --workspace=client
```

### 4. Build and Lint

```bash
# Build all workspaces (shared, client, server)
npm run build

# Lint client and server
npm run lint --workspace=client
npm run lint --workspace=server

# Preview built client
npm run preview --workspace=client
```

---

## Environment Variables Reference

### Server (`server/.env`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `OPENAI_API_KEY` | Yes | — | OpenAI API key |
| `OPENAI_MODEL` | No | `gpt-4o` | OpenAI model ID |
| `OPENAI_BASE_URL` | No | OpenAI default | Optional base URL for OpenAI-compatible providers |
| `PORT` | No | `3001` | Express server port (`10000` in `server/render.yaml`) |
| `ALLOWED_ORIGINS` | No | Allow all | Comma-separated allowed CORS origins |
| `NODE_ENV` | No | `development` | Environment mode (`development` or `production`) |

### Client (`client/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Production only | Backend base URL (leave empty in local dev to use Vite's `/api` proxy) |
| `VITE_APP_NAME` | No | Application display name (`BuildMyPC AI` in `.env.example`) |
| `VITE_APP_URL` | No | Deployed frontend URL |

---

## API Endpoints

### `POST /api/generate-build`

Accepts `{ "formData": { ... } }` (validated with Zod) and returns `{ "success": true, "build": { ... } }` containing the 8 recommended components, FPS estimates, performance scores, upgrade path, warnings, and reasoning. Rate-limited to 10 requests per minute per IP.

### `GET /health`

Returns:

```json
{
  "status": "ok",
  "timestamp": "2026-01-01T00:00:00.000Z",
  "version": "1.0.0"
}
```

---

## Deployment

- **Backend (Render):** Defined in `server/render.yaml` (`rootDir: server`, build `npm install && npm run build`, start `npm start`, `PORT=10000`). Set `OPENAI_API_KEY` and `ALLOWED_ORIGINS` in Render.
- **Frontend (Vercel):** Set Root Directory to `client`, Framework Preset to `Vite`, and configure `VITE_API_URL` to your deployed backend URL. `client/vercel.json` handles SPA routing.
