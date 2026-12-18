# AURA-X Architecture Summary

AURA-X is a responsive React/TypeScript single-page website. The client uses Vite, Wouter, TanStack Query, and tRPC; the server uses Node.js, Express, tRPC, Zod, and SuperJSON. Drizzle ORM stores user-owned goals, roadmaps, tasks, progress, attendance, resources, assessments, coaching messages, and activity in a MySQL/MariaDB-compatible database. AI and resource-provider calls are made server-side.

The main client experience is in `client/src/pages/Home.tsx`; reusable interactions and Auri are in `client/src/components/`. API procedures are in `server/routers.ts` and `server/routers/`; shared domain rules live in `shared/`. Detailed module, security, database, and deployment notes are in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Reporting semantics

- Scheduled workload uses task `estimatedMinutes` and is shown only as planned time for unfinished tasks scheduled today on active goals.
- Reported time uses the user's `actualMinutes` entry for tasks marked complete on the current browser-local day. It is user-reported, not automatically timed.
- Weekly progress date keys and completion timestamps use the browser's IANA timezone so the chart does not shift work across day boundaries relative to the user.

## Visual system

Preserve AURA-X's existing warm-ivory and charcoal palette, soft lavender and warm accent colors, established typography, star/orbit motifs, and user-controlled Auri mascot behavior. This correction changes dashboard data labels/calculation semantics, not the design system.
