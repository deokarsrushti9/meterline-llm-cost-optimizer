1. System Architecture

Current Prototype Flow

flowchart TD
    A[Visitor] --> B[React Workload Form]
    B --> C[Browser Local Storage]
    B --> D[Deterministic TypeScript Cost Engine]
    D --> E[Results and Top Eligible Models]

    A --> F[Plain-English Workload Description]
    F --> G[POST /api/intake]
    G --> H[Anthropic Messages API]
    H --> I[Structured Output Validation]
    I --> B
    G --> J[Manual Entry Fallback]
    J --> B

The architecture separates workload input, AI-assisted extraction, and deterministic cost calculations. The AI intake feature is optional; users can still use the manual calculator when AI intake is unavailable.

2. Technology Stack and Rationale

Component

Technology

Reason

Frontend

React 18

Interactive component-based interface

Language

TypeScript

Type safety and maintainability

Build tool

Vite

Fast development and production builds

Cost engine

TypeScript

Reproducible deterministic calculations

AI integration

Anthropic API

Plain-English workload extraction

Persistence

Browser local storage

Simple prototype-level workload persistence

Rate limiting

Upstash Redis

Shared request counters and budget controls

Deployment

Vercel

Hosting and API deployment

Testing

Automated tests

Validate calculations and input handling

CI

GitHub Actions

Automated checks on code changes

3. Data Flow

A visitor opens Meterline and enters workload information manually or describes the workload in plain English.

Manual workload information is stored in browser local storage.

For AI intake, the frontend sends a description to the server-side /api/intake endpoint.

The endpoint sends the description to the Anthropic Messages API using the configured prompt and structured output schema.

The returned output is checked against the expected structure, model IDs, task types, quality values, and numeric constraints.

Validated workload information is returned to the editable form.

The deterministic cost engine calculates current costs and estimated optimisation opportunities.

Results are displayed with cost comparisons, savings estimates, and eligible model recommendations.

The LLM is used for extraction rather than final cost calculations. This separation makes the calculation logic easier to test and reproduce.

4. Cost, Latency, and Abuse Controls

The intake endpoint includes the following controls:

Maximum description length to limit oversized requests.

IP-based request counting for rate limiting.

Daily budget reservation to control intended LLM usage.

Request timeouts to avoid waiting indefinitely for the provider.

Structured output validation before accepting AI-generated information.

Manual-entry fallback when AI intake fails.

These controls currently depend on configured Upstash Redis credentials.

The daily budget mechanism should not be interpreted as verified actual provider billing enforcement. Production deployment would require reconciliation against real API usage and billing records.

5. Scaling to 10,000 Reports per Day

The current application is a prototype and is not load-tested for 10,000 reports per day.

A production architecture could use the following approach:

flowchart TD
    A[Visitors] --> B[CDN and Web Frontend]
    B --> C[API Gateway]
    C --> D[Stateless API Workers]
    D --> E[Redis Cache and Rate Limits]
    D --> F[Managed PostgreSQL]
    D --> G[Job Queue]
    G --> H[Background Workers]
    H --> I[LLM Provider APIs]
    H --> F
    F --> J[Report Retrieval API]
    J --> B

Proposed Scaling Improvements

Stateless API workers: Allow multiple application instances to process requests independently.

Managed PostgreSQL: Store reports, workload configurations, and lead information persistently.

Redis: Support shared rate limits, caching, and budget tracking.

Job queue: Move longer-running AI extraction and report-generation work into background jobs.

Caching: Reuse suitable cached pricing and model catalogue data instead of repeatedly retrieving it.

Monitoring: Track API response times, error rates, provider failures, and resource consumption.

Load testing: Test concurrent requests and measure latency before increasing production capacity.

The actual infrastructure size and cost would be determined through load testing rather than assumed in advance.

6. Production Work Remaining

Persistent report and lead storage using a managed database.

Transactional email and report-link delivery.

Privacy-safe public report routes.

Dynamic Open Graph image generation.

Verified pricing and model catalogue coverage across all required providers.

Production monitoring and stronger abuse protection.

Reconciliation of daily budget reservations with actual LLM provider usage.

Load testing and capacity planning for 10,000 reports per day.

7. Current Architecture Limitations

Meterline currently demonstrates the core workload input and deterministic cost optimisation flow. It does not yet implement the complete production architecture described above.

The AI intake endpoint requires external API and Redis credentials, and live API behaviour has not yet been verified. Browser local storage is used instead of persistent server-side report storage.