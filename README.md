# 6-Week SWE Interview Prep Roadmap

An interactive **6-Week Software Engineer Interview Preparation Roadmap** built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Drizzle ORM (Supabase PostgreSQL)**.

Designed around **four parallel weekly chapters** (`DSA`, `System Design`, `Full-Stack Project`, `Career`) plus **Sunday Live Mock** sessions, complete with interactive step-by-step algorithm visualizers and system design architecture flow diagrams.

## Features

- **6-Week Overview Matrix & Weekly Deep-Dive Checklist** — Track progress across all 6 weeks with real-time completion percentages, LeetCode practice links, and debounced auto-saving weekly personal notes.
- **Interactive DSA Study Hub (17 Patterns + Animations)**
  - **Core 6-Week Pack (12 Patterns)**: Hashmap, Two Pointers, Sliding Window, Fast & Slow Pointers, Monotonic Stack, Binary Search, Linked List Reversal, Tree BFS/DFS, Graph Grid BFS, Heap, 1D DP, and Backtracking.
  - **Senior / Big Tech Bonus Pack (5 Patterns)**: Intervals, Union-Find (DSU), Trie, Dijkstra's Shortest Path, and 2D Dynamic Programming.
  - Each pattern includes intuition, when-to-use triggers, Big-O comparisons, copyable TypeScript templates, interview pitfalls, and Play/Pause/Step interactive animations.
- **System Design Hub + Interactive Flow Diagrams**
  - Covers **Core Building Blocks**, **URL Shortener (Case 1)**, **Real-time Chat App (Case 2)**, and **Distributed Rate Limiter & Payment Idempotency (Senior Bonus)** with step-by-step SVG architecture flows, trade-offs, and failure modes.
- **PostgreSQL Persistence via Supabase + Drizzle ORM** — All checklist states, personal notes, and view preferences persist in Supabase PostgreSQL with `postgres.js` (`prepare: false` for Transaction Pooler), Zod-validated REST API routes, and transactional reset.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router, Turbopack) + React 19 |
| Language | TypeScript (strict mode) |
| Styling & UI | Tailwind CSS v4 + shadcn/ui (Radix UI + Lucide Icons + Sonner) |
| Database & ORM | Supabase PostgreSQL (`postgres`) + Drizzle ORM |
| Validation | Zod |

## Architecture Overview

```text
src/
├── app/
│   ├── page.tsx                     # Server Component loading initial state from Supabase PostgreSQL
│   ├── layout.tsx                   # Dark/Gold theme + Thai/Inter/Mono fonts
│   └── api/
│       ├── roadmap/route.ts         # GET full roadmap state
│       ├── tasks/[taskId]/route.ts  # PATCH task completion (Zod-validated)
│       ├── notes/[week]/route.ts    # PUT weekly personal notes
│       ├── preferences/route.ts     # PATCH active tab & selected week
│       └── reset/route.ts           # POST transactional reset
├── components/
│   ├── dsa/                         # 17 DSA patterns + interactive visualizers
│   ├── system-design/               # System design cases + interactive SVG flow diagrams
│   ├── roadmap/                     # Overview matrix, weekly checklist, dialogs
│   └── ui/                          # shadcn/ui primitives
├── data/                            # Strongly-typed roadmap, DSA, and System Design content
├── db/                              # Drizzle PostgreSQL schema + Supabase connection pool
└── lib/                             # Progress helpers & server-side roadmap service
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation & Development

```bash
# 1. Install dependencies
npm install

# 2. Configure Supabase connection string
cp .env.example .env.local
# Edit .env.local and set DATABASE_URL to your Supabase Transaction Pooler URL

# 3. Push PostgreSQL schema (optional — tables are also auto-initialized on first request)
npm run db:push

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js dev server with Turbopack |
| `npm run build` | Build production bundle |
| `npm run start` | Run production server |
| `npm run db:push` | Push Drizzle schema changes to Supabase PostgreSQL |
| `npm run db:studio` | Open Drizzle Studio GUI to inspect your Supabase database |
