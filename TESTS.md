# Tests
Run: `npm test`. All are in `tests/core.test.ts`.
- Cost engine (6): current cost, downgrade, caching, batch, no double-counting, frontier rule
- LLM output validation (3): non-JSON, out-of-range share, valid output
API (3, `tests/api.test.ts`): input length, rate limit, fallback on invalid LLM output.
Also: budget test (tests/api.test.ts) and top-three eligibility test (tests/core.test.ts). Total 14.
