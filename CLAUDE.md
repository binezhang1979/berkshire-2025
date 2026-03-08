# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

No test runner or linter is configured in this project.

## Architecture

This is a **Next.js 15 App Router** project with a fixed sidebar layout. All pages are under `app/` and share the layout defined in `app/layout.tsx`, which renders a fixed left `<Sidebar>` (width `w-64`) and a `<main>` with `ml-64`.

### Data flow

All financial data lives in a single file: `data/berkshire.ts`. It exports typed arrays (`keyMetrics`, `operatingEarnings`, `cashVsEquity`, `topHoldings`, `subsidiaryEarnings`, `assetAllocation`, `shareholderLetterHighlights`, `riskFactors`). Pages and chart components import directly from this file — there is no API layer or state management.

### ECharts rendering

All chart components in `components/charts/` use `echarts-for-react` (`ReactECharts`). Because ECharts requires browser APIs, every chart is loaded with `dynamic(..., { ssr: false })` in the pages that use them. Chart components are always marked `'use client'` and accept no props — they import their data directly from `data/berkshire.ts`.

### Styling

Tailwind CSS with a custom `berk` color palette defined in `tailwind.config.ts`:
- `berk-navy` (`#0f1a2e`) — primary dark background, text
- `berk-accent` (`#c9973a`) — gold accent, active nav item, highlights
- `berk-light` (`#f4f6f9`) — page background
- `berk-muted` (`#8a97a8`) — secondary text
- `berk-border` (`#e2e8f0`) — card borders

Cards use the pattern: `bg-white rounded-xl border border-berk-border p-5`.

### Route structure

| Route | Page |
|---|---|
| `/` | Overview dashboard (main entry point — charts + metrics + quotes + risks) |
| `/shareholder` | Shareholder letter highlights |
| `/financials` | Financial data detail |
| `/assets` | Asset allocation detail |
| `/subsidiaries` | Subsidiary operating earnings |
| `/risks` | Risk factors |
| `/comparison` | Year-over-year comparison |

### Adding a new chart

1. Add data to `data/berkshire.ts`
2. Create `components/charts/YourChart.tsx` — mark `'use client'`, import data from `@/data/berkshire`, return `<ReactECharts option={...} style={{ height: '100%', width: '100%' }} />`
3. In the page, import with `dynamic(() => import('@/components/charts/YourChart'), { ssr: false })`
