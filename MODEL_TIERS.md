# Model tiers (PROVISIONAL)
1. Scoring Methodology

Models are classified using three capability tiers:

Tier 3 – Frontier: Best suited for complex reasoning, difficult coding, and tasks requiring strong judgment.

Tier 2 – Good: Suitable for general-purpose tasks, everyday coding, summarisation, and moderate reasoning.

Tier 1 – Basic: Suitable for simple, repetitive, high-volume tasks such as classification, extraction, and routing.

These tiers are product-selection judgments based on provider descriptions and published benchmark evidence where available. They are not universal quality guarantees.

2. Anthropic Models

Official sources:

https://platform.claude.com/docs/en/models/overview

https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence

https://www.anthropic.com/claude-haiku-5-5

Model

General tier

Reasoning

Claude Opus 5.5

3

Complex coding, long-running agentic work, and knowledge tasks.

Claude Sonnet 5.5

2

Strong balance of speed, capability, and cost.

Claude Haiku 5.5

1

High-volume, latency-sensitive tasks.

Haiku can be treated as Tier 2 for simpler classification and extraction tasks where speed and consistency matter more than complex reasoning.

Claude Fable 5.2 is a higher-priced model positioned for demanding reasoning and long-horizon agentic work. It should be included as a possible Tier 3 alternative if supported by the application.

3. OpenAI Models

Official sources:

https://developers.openai.com/api/docs/models

https://developers.openai.com/api/docs/guides/model-selection

Model

General tier

Reasoning

GPT-6.3 Astra

3

Complex reasoning, coding, and demanding research tasks.

GPT-6.2 Sol

2

General-purpose work and multi-step workflows.

GPT-6 Luna

1

Cost-sensitive, frequent, bounded tasks.

These tiers follow the provider's model-selection guidance. The actual quality of a model depends on the workload and should be validated with task-specific evaluations.

4. Task-Specific Tier Assumptions

The following are provisional recommendations for the six workload categories in Meterline.

Task type

Tier 3

Tier 2

Tier 1

Coding

Opus / Astra

Sonnet / Sol

Haiku / Luna

Classification

Opus / Astra

Sonnet / Sol

Haiku / Luna

Extraction

Opus / Astra

Sonnet / Sol

Haiku / Luna

Summarisation

Opus / Astra

Sonnet / Sol

Haiku / Luna

Customer support

Opus / Astra

Sonnet / Sol

Haiku / Luna

Reasoning

Opus / Astra

Sonnet / Sol

Haiku / Luna

These are initial assumptions, not verified benchmark rankings. For classification and extraction, lower-tier models may be sufficient when outputs are straightforward and validated. For complex coding and reasoning, stronger models are preferred.

5. Benchmark Evidence and Limitations

Useful benchmark references:

Anthropic model comparisons: https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence

Claude Haiku 5.5 performance: https://www.anthropic.com/claude-haiku-5-5

Claude Sonnet 5.5 performance: https://www.anthropic.com/claude-sonnet-5-5

OpenAI model selection: https://developers.openai.com/api/docs/guides/model-selection

Benchmarks such as Terminal-Bench and SWE-bench can help evaluate coding performance. Reasoning and knowledge-work benchmarks provide additional evidence for more complex tasks.

However, benchmark scores are not directly interchangeable across different evaluation environments. Meterline's tier assignments should eventually be validated against real workloads, output quality, latency, and cost per completed task.

6. Limitations

Tier assignments are provisional and should not be interpreted as objective rankings.

Model performance can vary by prompt, task complexity, and output requirements.

A cheaper model is not automatically a suitable replacement for a more capable model.

Quality requirements should be checked before recommending a downgrade.

Hosted open-weight models and additional providers must be evaluated separately before being included in the final comparison.