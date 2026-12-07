# SmartGrid.TN — Intelligent Energy Platform for Residential Prosumers

A production-grade residential microgrid management and simulation platform featuring AI-driven news summaries, Open-Meteo weather forecasting, multi-zone automated load shedding, and real-time battery storage optimization.

SmartGrid.TN combines live telemetry, predictive analytics, tariff simulation, and resilience planning in a single monorepo. It is designed for photovoltaic prosumers who need to understand not only how much energy they produce and consume, but also how long critical loads can survive a grid outage and what that means for cost and carbon impact.

---

## 1. Project Title & Overview

**SmartGrid.TN — Intelligent Energy Platform for Residential Prosumers**

The platform models a residential installation with:

- A photovoltaic array and configurable solar forecast location.
- Three independent lithium-ion battery banks with per-bank reserve limits.
- Four priority zones, from medical/critical loads to non-essential loads.
- Appliance-level telemetry, aging simulation, and eco-audit recommendations.
- Tunisian STEG tariff-tier billing, solar savings, and CO₂ impact analysis.
- Live clean-energy news curated by a Groq-powered agent.
- Island-mode blackout simulation with staged shedding and survival-horizon forecasting.

All resilience features are implemented as non-destructive live overrides. The core dispatch engine, saved operator settings, and authentication logic remain unchanged.

---

## 2. Key Features

### 4-Zone Intelligent Load Shedding

Priority-based management from **Zone 1 (Medical/Critical)** to **Zone 4 (Non-essential)**:

| Zone | Priority | Typical Role |
| --- | --- | --- |
| Zone 1 | Critical | Medical devices, refrigerator, server rack |
| Zone 2 | High | Workstations, office climate |
| Zone 3 | Medium | Kitchen, laundry, flexible loads |
| Zone 4 | Low | EV auxiliary charging, outdoor lighting |

The simulator supports manual disconnect/reconnect, priority editing, progressive reduction in ECO mode, and staged shedding during island mode.

### Open-Meteo Weather Integration

- Live hourly forecast from the Open-Meteo Weather API.
- Solar prediction from `shortwave_radiation`, `temperature_2m`, and `cloud_cover`.
- Configurable latitude, longitude, panel area, and module efficiency.
- Temperature derating of `-0.4% / °C` above `25°C`.
- 24-hour cloud/risk detection that temporarily raises the effective battery reserve and raises a bell notification.

### Survival Horizon & Island Mode

- Real-time autonomy calculations displayed as readable durations such as `18h 30m`.
- **Simuler Coupure Réseau (Mode Îlot)** toggle in the global header.
- Grid supply displayed as `0 kW (COUPÉ)` during blackout simulation.
- Zone 4 is shed first; Zone 3 follows after 8 seconds; Zone 1 remains locked ON.
- Temporary 1-hour zone boost with recalculated survival horizon and a warning when Zone 1 autonomy drops below 8 hours.
- Slim, dismissible global emergency banner for island mode or Zone 1 autonomy under 4 hours.

### STEG Bill & CO₂ Impact Simulator

- Official Tunisian low-voltage tariff brackets with prorated monthly and bimestrial calculation.
- Line-item accounting for energy, power subscription, CL, FTE, RTT, tax stamps, and VAT.
- Solar feed-in credit offset and bill reduction percentage.
- Solar ROI and payback tracking.
- Printable, single-page A4 landscape PDF report with hidden application chrome.
- Tunisian grid emissions factor of `0.580 kg CO₂ / kWh`, with tree-equivalent and vehicle-kilometer offsets.

### AI-Powered Green Energy News Agent

- Server-side ingestion from CleanTechnica and PV Magazine RSS feeds.
- Articles are ranked by publication date, with today/yesterday prioritized.
- Groq `llama-3.3-70b-versatile` summarizes each article into homeowner-friendly takeaways and a prosumer tip.
- Groq receives only the RSS title and description; the server attaches the exact RSS link as `source_url`.
- Curated bilingual mock articles are used when `GROQ_API_KEY` is missing or upstream requests fail.
- Interface language switching between French and English updates stored notification copy at render time.

---

## 3. Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js, React, Tailwind CSS, Chart.js / Recharts |
| **Backend** | Node.js, Express, Prisma ORM, SQLite / PostgreSQL |
| **AI & External APIs** | Groq API SDK, Open-Meteo Weather API, RSS parser |
| **Language & Tooling** | TypeScript, Vite, tsx, concurrently |
| **UI Enhancements** | React Router, Lucide React, Framer Motion, i18next |

> Implementation note: the current repository builds the React UI with Vite and serves it as a single-page application. The component layer is React/TypeScript and can be hosted from a Next.js shell when that deployment model is required.

---

## 4. Project Structure (Monorepo Layout)

```text
Smart_Grid/
├── client/                          # React + TypeScript frontend
│   ├── public/                      # Static assets
│   ├── scripts/                     # Client helper scripts
│   ├── src/
│   │   ├── components/
│   │   │   ├── energy-flow/         # Animated SVG power-flow diagram
│   │   │   ├── layout/              # Header, Sidebar, EmergencyBanner
│   │   │   └── ui/                  # Modal, StatCard, SurvivalHorizonWidget
│   │   ├── context/                 # System, Language, Theme providers
│   │   ├── i18n/                    # i18n configuration and entity localization
│   │   ├── locales/                 # en.json and fr.json copy
│   │   ├── pages/                   # Route pages for every module
│   │   ├── services/                # API, weather, survival, notification i18n
│   │   ├── types/                   # Shared client-side TypeScript types
│   │   ├── App.tsx                  # Routes and global layout
│   │   ├── main.tsx                 # React entry point
│   │   └── index.css                # Tailwind layers and print/PDF rules
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── server/                          # Express + Prisma backend
│   ├── prisma/
│   │   ├── schema.prisma            # Data model and generator settings
│   │   └── migrations/              # Created after the first migration
│   ├── src/
│   │   ├── generated/prisma/        # Generated Prisma client
│   │   ├── financial/               # STEG tariff calculator
│   │   ├── routes/                  # /api route definitions
│   │   ├── services/                # News agent and RSS/Groq integration
│   │   ├── simulation/              # Core dispatch engine
│   │   ├── types/                   # Server-side DTOs
│   │   ├── db.ts                    # Prisma client singleton
│   │   ├── index.ts                 # Express bootstrap and static hosting
│   │   └── seed.ts                  # Idempotent demo-data seeding
│   ├── dist/                        # Compiled server output
│   ├── .env.example
│   └── package.json
│
├── package.json                     # Monorepo scripts
└── README.md
```

---

## 5. Getting Started & Local Installation

### Prerequisites

- Node.js 18 or newer
- npm
- A Groq API key if you want live AI-generated news summaries

### 1. Clone the repository

```bash
git clone <repository-url>
cd Smart_Grid
```

### 2. Install dependencies

The root package only installs the development orchestration tooling. Install each workspace explicitly:

```bash
npm install
npm --prefix server install
npm --prefix client install
```

> On Windows PowerShell, if `npm.ps1` is blocked by execution policy, use `cmd /c npm ...` for the same commands.

### 3. Configure the server environment

```bash
cd server
copy .env.example .env
```

Edit `server/.env`:

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

`GROQ_API_KEY` is optional. Without it, the news page uses the built-in mock dataset and clearly reports `source: 'mock'`.

### 4. Run database migrations

From the `server` directory:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

This creates the SQLite database and applies the schema. The Prisma client is generated to `server/src/generated/prisma`, which is imported by `server/src/db.ts`.

If you prefer schema synchronization without creating a migration history, the repository also provides:

```bash
npm run prisma:push --prefix server
```

### 5. Launch both applications

From the repository root:

```bash
npm run dev
```

This starts both services concurrently:

- Frontend: <http://localhost:3000>
- Backend API: <http://localhost:5000/api>
- Health check: <http://localhost:5000/health>

The server automatically seeds baseline zones, appliances, batteries, settings, and tariff data on startup.

### 6. Verify the installation

Open <http://localhost:3000> and check:

1. The overview dashboard shows KPI cards and the energy-flow diagram.
2. `/zones` displays four zone cards with identical footer actions.
3. `/batteries` renders the SOC curve and stored-vs-available charts.
4. `/news` shows article cards and the **Actualiser via Agent IA** button.
5. `/impact` produces a clean one-page PDF via the browser print dialog.

### 7. Production build

```bash
npm run build
```

The client output is written to `client/dist/` and the compiled server output to `server/dist/`.

---

## 6. Cloud Deployment Guide

SmartGrid.TN can be deployed either as a single Express-hosted application or as two separate services.

### Option A — Single web service, recommended for simple deployments

Railway, Render, or Fly.io can build the monorepo and let Express serve `client/dist/` because `server/src/index.ts` automatically detects and serves a built client.

Suggested configuration:

| Setting | Value |
| --- | --- |
| Build command | `npm install && npm --prefix server install && npm --prefix client install && npm run build` |
| Start command | `npm start` |
| Port | `$PORT` or `5000` |
| Health check | `/health` |
| Environment | `PORT`, `GROQ_API_KEY`, `DATABASE_URL` when using PostgreSQL |

Before relying on `npm start` in a managed environment, ensure the generated Prisma client is available to the compiled server output. The current generator writes to `server/src/generated/prisma`; deployments that require compiled JavaScript only should either copy that directory into `server/dist/generated/prisma` after build or run the API through `tsx` from `server/src/index.ts`.

### Option B — Separate API and frontend services

1. **API service**
   - Root directory: `server`
   - Build: `npm install && npm run build`
   - Start: `npm start` or `npx tsx src/index.ts`
   - Environment: `PORT`, `GROQ_API_KEY`, `DATABASE_URL`

2. **Frontend service**
   - Root directory: `client`
   - Build: `npm install && npm run build`
   - Publish directory: `client/dist`
   - Add a rewrite/proxy so `/api/*` forwards to the API service.

### PostgreSQL on Railway or Render

The checked-in schema uses SQLite by default. For a managed PostgreSQL database, update `server/prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Then set `DATABASE_URL` in the platform dashboard and run:

```bash
npx prisma migrate deploy
npx prisma generate
```

### Deployment checklist

- Set `GROQ_API_KEY` to enable live AI news summaries.
- Configure the rewrite from `/api` to the backend when hosting the client separately.
- Expose `/health` for platform health checks.
- Keep `server/.env` out of version control.
- Run `npm run build` before finalizing the deployment.
- Confirm the news fallback still works if Groq or RSS feeds are unreachable.

---

## Disclaimer

SmartGrid.TN is an intelligent simulation and analytics platform for photovoltaic energy management and Tunisian STEG tariff estimation. It does not control physical grid switches and does not replace official invoices issued by the Société Tunisienne de l'Électricité et du Gaz (STEG).
