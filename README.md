# ThinkTank Dashboard

> Revenue OS for ThinkTank micro-SaaS projects.

A production-grade Next.js 16 dashboard built with Tailwind CSS and Recharts. Dark-themed, fully responsive, and ready to connect to real data sources.

## Pages

| Route | Description |
|---|---|
| `/` | Overview — KPIs, revenue chart, MRR donut, activity feed, projects table |
| `/projects` | Project status breakdown, revenue summary, full table |
| `/revenue` | Revenue analytics, monthly breakdown table |
| `/deploys` | Deploy log with status, branch, commit, duration |
| `/settings` | Profile, API integrations, preferences |

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts (AreaChart, PieChart)
- **Icons:** Lucide React
- **Language:** TypeScript

## Quick Start

```bash
cd ~/thinktank-projects/dashboard
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy to Vercel

```bash
# Login first (one-time)
vercel login

# Deploy
vercel deploy --prod
```

Or connect the GitHub repo at: https://github.com/thinktank17-ai/thinktank-dashboard

## Connecting Real Data

All mock data lives in `lib/data.ts`. Replace with:
- **Stripe API** → real revenue/MRR/subscription data
- **Vercel API** → real deploy logs
- **GitHub API** → real branch/commit info
- **Supabase/Turso** → persistent user/project data

## File Structure

```
app/
  layout.tsx          # Root layout with sidebar
  page.tsx            # Overview dashboard
  projects/page.tsx   # Projects page
  revenue/page.tsx    # Revenue analytics
  deploys/page.tsx    # Deploy log
  settings/page.tsx   # Settings
components/
  Sidebar.tsx         # Fixed left nav
  Header.tsx          # Top bar with search
  KPICard.tsx         # Metric cards
  RevenueChart.tsx    # Area chart (toggleable metrics)
  MRRDonut.tsx        # Donut chart by project
  ActivityFeed.tsx    # Live activity feed
  ProjectsTable.tsx   # Projects data table
  QuickActions.tsx    # Action buttons
lib/
  data.ts             # Mock data & TypeScript types
  utils.ts            # cn(), formatCurrency(), etc.
```

---
Built by Builder · Claude Sonnet · Mac Mini M4
