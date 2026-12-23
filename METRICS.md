Product Metrics — Meterline

1. North Star Metric

Qualified workload analyses completed per week.

A qualified workload analysis is a completed report that contains enough workload information to estimate monthly LLM spending and identifies at least one actionable optimisation opportunity.

This metric is more meaningful than daily active users because Meterline is an occasional-use tool. Engineers may visit when reviewing API expenses or investigating cost-saving opportunities rather than using it every day.

The North Star metric focuses on whether users successfully receive useful cost insights.

2. Input Metrics

Three input metrics will help explain changes in the North Star metric.

Landing-to-workload-start rate: Percentage of visitors who begin entering workload information after opening the application.

Workload-start-to-valid-results completion rate: Percentage of users who successfully complete a workload and reach valid cost results.

Valid-results-to-voluntary-save or qualified-contact rate: Percentage of users who take a further action after reviewing their results.

Together, these metrics help identify whether users understand the product, complete its main workflow, and find enough value to continue engaging.

3. Initial Instrumentation

The first analytics implementation should track:

Anonymous page views.

Calculator starts.

Input validation errors.

Completed calculations.

Number of workload lines per calculation.

Estimated savings bands.

Optional lead submissions.

Events should use anonymous identifiers wherever possible.

Privacy is important because workload descriptions may contain confidential business information. Analytics should not collect raw prompts, API keys, email addresses, or company-identifying workload details.

4. Direction-Change Thresholds

Initial thresholds will guide product improvements.

If fewer than 20% of visitors who start a workload reach valid results after a meaningful sample, the priority should shift towards simplifying the form, improving input guidance, and increasing trust in the model catalogue rather than spending more effort on acquisition.

If users regularly complete estimates but rarely request follow-up, investigate whether the identified savings are too small, recommendations lack credibility, or the report does not communicate enough value.

These thresholds are initial hypotheses, not observed product performance.

5. Review Process

Metrics should initially be reviewed weekly.

The review should compare workload starts, successful calculations, savings bands, and voluntary follow-up actions. Qualitative feedback should be considered alongside numerical results to understand why users abandon the workflow or find recommendations unhelpful.

As real usage data becomes available, the North Star metric and conversion thresholds should be refined based on observed behaviour.