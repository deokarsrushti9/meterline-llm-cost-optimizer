# Architecture

## Current prototype flow

```mermaid
flowchart TD
  A[Visitor] --> B[React workload form]
  B --> C[Browser local storage]
  B --> D[Deterministic TypeScript cost engine]
  D --> E[Results and top eligible options]
  A --> F[Optional plain-English description]
  F --> G[POST /api/intake]
  G --> H[Anthropic Messages API]
  H --> I[JSON/tool output validation]
  I --> B
  G --> J[Manual-entry fallback on failure]
```

## Stack

- React 18 and TypeScript for the interactive form and results.
- Vite for local development and frontend bundling.
- A TypeScript cost engine for deterministic estimates.
- An optional server-side/edge intake endpoint for LLM parsing.
- Browser local storage for prototype workload persistence.

## Cost and latency controls currently present

The intake endpoint caps description length, applies an IP request counter, reserves a fixed amount against a daily budget, and uses request timeouts. These controls depend on configured Upstash Redis credentials. The current implementation must be reviewed before production: verify key expiry/window semantics, provider billing assumptions, and enforcement against actual spend.

## Data flow

The visitor enters workload lines manually or describes them in plain English. The intake endpoint asks the configured LLM to return structured workload fields. The result is validated against known model IDs and allowed task/quality values before it is passed to the editable form. The cost engine then calculates estimates without calling an LLM.

## Production work still required

- Add persistent report and lead storage (e.g. Supabase/Postgres).
- Add transactional email and report-link delivery.
- Add privacy-safe public report routes and dynamically generated Open Graph images.
- Add verified provider/model catalogue data and a source/date for every price.
- Add production monitoring, stronger abuse controls, and a deployment pipeline.
- Load test and redesign for 10,000 reports/day using a queue, stateless API workers, caching, and managed database capacity.
