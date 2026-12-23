Meterline — LLM Cost Optimizer

Meterline is a React and TypeScript application designed to help developers and engineering teams estimate monthly LLM spending and explore cost optimisation opportunities. It provides editable workload inputs, deterministic cost calculations, model comparisons, and an optional AI-powered plain-English intake experience.

Live Demo: https://meterline-llm-cost-optimizer-tau.vercel.app

GitHub Repository: https://github.com/deokarsrushti9/meterline-llm-cost-optimizer

Screenshots and Demo

Add at least three screenshots showing:
https://drive.google.com/drive/folders/1xI9pxv8Nf4luae7fLIqXlHSpVxM9rHgx?usp=sharing
![alt text](image.png)
![![alt text](image-2.png)](image-1.png)

Demo Video
https://drive.google.com/drive/folders/1xI9pxv8Nf4luae7fLIqXlHSpVxM9rHgx?usp=sharing
Features

Multiple editable workload lines.

Browser local-storage persistence.

Deterministic monthly LLM cost calculations.

Model selection and cost comparison.

Caching and batch optimisation assumptions.

Model downgrade recommendations based on quality requirements.

Top eligible model recommendations.

Plain-English AI intake with structured output validation.

Manual input fallback when AI intake is unavailable.

Technology Stack

Frontend: React, TypeScript, Vite

Styling: CSS

Backend: TypeScript API endpoint

AI integration: Anthropic API

Rate limiting and budget control: Upstash Redis

Testing: Automated test suite

Deployment: Vercel

CI: GitHub Actions

Run Locally

Requirements: Node.js 22 or newer and npm.

git clone https://github.com/deokarsrushti9/meterline-llm-cost-optimizer.git
cd meterline-llm-cost-optimizer
npm install
npm run dev

Open the local URL printed by Vite, normally http://localhost:5173.

Run Checks

npm test
npm run typecheck
npm run lint
npm run build

Environment Variables

Copy .env.example to .env.local only when testing AI intake.

ANTHROPIC_API_KEY — Anthropic API authentication.

UPSTASH_REDIS_REST_URL — Redis REST endpoint.

UPSTASH_REDIS_REST_TOKEN — Redis REST authentication token.

Never commit API keys or other secrets.

Without the required credentials, manual workload entry should remain available.

Architecture and Design Decisions

Deterministic cost engine: Cost calculations use TypeScript rather than an LLM, making calculations reproducible and easier to test.

Browser persistence: Workload state is stored in local storage so users can use the prototype without creating an account.

Optional AI intake: AI assists with workload extraction, while manual entry remains available as a fallback.

Structured validation: AI-generated output is validated before being used by the cost engine.

Separation of responsibilities: The AI intake handles extraction, while the cost engine handles calculations and optimisation.

Current Limitations

The model catalogue is incomplete and does not yet cover all six required providers.

Model IDs and prices require verification against current official provider documentation.

Live Anthropic API intake has not yet been verified.

Database-backed lead capture and transactional email are not implemented.

Persistent public shareable reports and dynamic Open Graph images are not implemented.

The application is deployed as a prototype, not a fully production-ready service.

Testing and CI

The automated test suite contains 14 tests covering cost calculations, optimisation behaviour, output validation, API protection, and model recommendation eligibility.

Latest local verification:

Tests: 14 passed.

Type-check: Passed.

Lint: Passed.

Production build: Passed.

GitHub Actions: All three checks passed.

Project Documentation

Additional documentation is available in the repository:

ARCHITECTURE.md — application architecture.

BUILD_LOG.md — development log.

RETRO.md — project retrospective.

TESTS.md — automated test coverage.

PRICING_SOURCES.md — pricing references.

MODEL_TIERS.md — model tier assumptions.

PROMPTS.md — AI prompt and schema.

GTM.md — go-to-market strategy.

UNIT_ECONOMICS.md — unit economics.

CUSTOMER_CONVERSATIONS.md — customer feedback documentation.

METRICS.md — product metrics.