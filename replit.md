# PREC 2026 Event Landing Site

A single-page event landing site and backend for the **4th Philippine Renewable Energy Conference & Exhibition 2026** (Oct 28–29, Manila), organized by e-vents Philippines.

## Run & Operate

- `pnpm --filter @workspace/prec-landing run dev` — frontend dev server
- `pnpm --filter @workspace/api-server run dev` — API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + shadcn/ui + framer-motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec at `lib/api-spec/openapi.yaml`)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/prec-landing/src/` — React frontend
  - `src/pages/Home.tsx` — single page, assembles all sections
  - `src/components/` — one component per section (Hero, Countdown, RegistrationForm, Speakers, Sponsors, Gallery, Footer, Navbar)
  - `src/index.css` — brand color tokens (teal, green, gold, sky blue)
- `artifacts/api-server/src/routes/registrations.ts` — POST /api/register, GET /api/registrations, GET /api/registrations/stats
- `lib/db/src/schema/registrations.ts` — registrations table (Drizzle)
- `lib/api-spec/openapi.yaml` — API contract (source of truth)

## Brand Colors

| Name | Hex | CSS var |
|------|-----|---------|
| Primary deep teal | #3D7A8C | `--primary` |
| Secondary green | #4DB88A | `--secondary` |
| Dark teal | #1B4B5C | `--color-dark-teal` |
| Sky blue | #5AA9DC | `--color-sky-blue` |
| Gold | #F5B942 | `--color-gold` |
| Charcoal | #1A1A1A | footer bg |
| Light bg | #F7F9FA | `--background` |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/register | Submit event registration |
| GET | /api/registrations | List all registrations (internal; add auth later) |
| GET | /api/registrations/stats | Aggregate counts by inquiry type |
| GET | /api/healthz | Health check |

## Registration Fields

`prescreen_answer` (yes/no/planning), `full_name`, `job_title`, `company_name`, `email` (unique), `mobile_number`, `inquiry_type` (attendee/sponsor/exhibitor/speaker), `created_at`

## Architecture Decisions

- All CSS color tokens live in `src/index.css` CSS custom properties — never hardcoded inline — so minor brand tweaks are a single-file change.
- The registrations endpoint deduplicates on email (case-insensitive) and returns 409 on duplicate.
- `GET /api/registrations` intentionally has no auth for now; the code comment marks where auth middleware should be added.
- Zod v4 methods (`zod.int()`, `zod.email()`) are not available in the workspace's Zod v3 catalog. Use `type: number` (not `type: integer`) and omit `format: email` in the OpenAPI spec to avoid Orval generating unsupported validators.

## User Preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `react-icons/si` exports (`SiLinkedin`, `SiFacebook`) may not match the package version installed. Use `lucide-react` icons instead.
- OpenAPI `type: integer` generates `zod.int()` which fails in Zod v3 — use `type: number` instead.
- OpenAPI `format: email` generates `zod.email()` which fails in Zod v3 — omit the format.
- Always run codegen after spec changes: `pnpm --filter @workspace/api-spec run codegen`
