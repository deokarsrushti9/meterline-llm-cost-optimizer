# Meterline — LLM Cost Optimizer

A React + TypeScript prototype for estimating monthly LLM workload spend and exploring deterministic optimisation levers. It includes editable workload lines, a cost engine, top-eligible-model comparison, and an optional plain-English intake endpoint.

> **Submission status:** This package is a working prototype, not a verified complete Round 1 submission. The current model catalogue is incomplete and its model IDs/prices must be checked against live official provider documentation before use. Database-backed lead capture, transactional email, public shareable reports, dynamic Open Graph images, and production deployment are not implemented in this codebase.

## Run locally

Requirements: Node.js 22 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Run checks:

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

Copy `.env.example` to `.env.local` only if testing AI intake. Configure credentials privately; never commit `.env.local`.

## Environment variables

- `ANTHROPIC_API_KEY` — required for AI intake.
- `UPSTASH_REDIS_REST_URL` — required for the current rate-limit and budget implementation.
- `UPSTASH_REDIS_REST_TOKEN` — required for the current rate-limit and budget implementation.

Without these values, manual workload entry should remain available.

## Current scope

- Multiple workload lines and browser local-storage persistence.
- Deterministic cost estimates with model selection, caching, batch, and committed-capacity assumptions.
- Plain-English intake endpoint with schema validation and manual fallback.
- Results summary and top eligible model options from the included catalogue.

## Decisions and limitations

1. Cost calculations use deterministic TypeScript rather than an LLM so estimates are reproducible.
2. Workload state is stored in browser local storage to avoid requiring an account for the prototype.
3. AI intake is optional; the manual form is the fallback when credentials or the endpoint are unavailable.
4. The current catalogue is intentionally not represented as six-provider coverage; do not treat its prices as verified current prices.
5. Production lead storage, email delivery, public report persistence, and dynamic social preview generation remain future work.

## Required before submission

See `SUBMISSION_STATUS.md` and `TODO_BEFORE_SUBMITTING.md`. Do not claim customer interviews, build-log activity, CI success, deployment, or pricing verification unless actually completed.
