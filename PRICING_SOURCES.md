# Pricing sources
All prices are in USD per 1 million tokens (MTok). Pricing checked against official provider documentation on 2026-12-23. Prices may change; re-check before using the calculator for production estimates.

1. Anthropic

Official source: https://platform.claude.com/docs/en/about-claude/pricing

Prompt caching reference: https://platform.claude.com/docs/en/build-with-claude/prompt-caching

Claude Opus 5.5

Input: $4.00

Output: $20.00

5-minute cache write: $5.00

1-hour cache write: $8.00

Cache read: $0.20

Batch API: 50% discount on input and output.

Claude Sonnet 5.5

Input: $2.00

Output: $10.00

5-minute cache write: $2.50

1-hour cache write: $4.00

Cache read: $0.10

Batch API: 50% discount on input and output.

Claude Haiku 5.5

For prompts up to 100,000 tokens:

Input: $0.10

Output: $0.50

5-minute cache write: $0.125

1-hour cache write: $0.20

Cache read: $0.01

Batch API: 50% discount on input and output.

For prompts over 100,000 tokens:

Input: $0.50

Output: $2.50

5-minute cache write: $0.625

1-hour cache write: $1.00

Cache read: $0.05

Pricing notes: Anthropic's prompt caching modifiers can stack with Batch API discounts. Haiku 5.5 pricing depends on prompt length, including cached input tokens.

2. OpenAI

Official source: https://developers.openai.com/api/docs/pricing

The following are standard short-context rates.

GPT-6.3 Astra

Input: $8.00

Output: $40.00

Cached input: $0.40

30-minute cache write: $10.00

12-hour cache write: $20.00

GPT-6.2 Sol

Input: $2.00

Output: $10.00

Cached input: $0.10

30-minute cache write: $2.50

12-hour cache write: $5.00

GPT-6 Luna

Input: $0.10

Output: $0.50

Cached input: $0.01

30-minute cache write: $0.125

12-hour cache write: $0.25

Pricing notes:

These figures represent standard short-context pricing.

OpenAI publishes separate long-context rates for eligible models.

Batch/Flex pricing is a separate pricing tier and should not be confused with standard pricing.

Use the official pricing page for the applicable model, context length, and processing tier.

3. Source and accuracy limitations

Pricing is provider-published reference data, not a guaranteed quotation.

Actual costs can vary with context length, caching, processing tier, and other provider-specific features.

Model quality tiers and recommendations are separate from pricing. They should not be treated as official provider rankings.

The calculator should clearly identify estimates and disclose its pricing assumptions.

Last checked: 2026-12-23.