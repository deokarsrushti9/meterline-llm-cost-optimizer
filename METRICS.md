# Metrics

## North Star metric
Qualified workload analyses completed per week: reports that include enough workload detail to estimate spend and expose at least one actionable optimisation. This is more meaningful than daily active users for a tool that engineers may use occasionally.

## Input metrics
1. Landing-to-workload-start rate.
2. Workload-start-to-valid-results completion rate.
3. Valid-results-to-voluntary-save or qualified-contact rate.

## First instrumentation
Track anonymous page views, calculator starts, validation errors, completed calculations, workload-line count, result savings band, and optional lead submissions. Avoid logging raw prompts, API keys, email addresses, or company-identifying workload details in analytics.

## Direction-change threshold
If fewer than 20% of visitors who start a workload reach a valid result after a meaningful sample, prioritise form simplification and model-catalogue trust over acquisition. If users complete estimates but rarely request follow-up, investigate whether the savings are too small or the report lacks credibility.

All thresholds are initial hypotheses and should be revisited after real usage data exists.
