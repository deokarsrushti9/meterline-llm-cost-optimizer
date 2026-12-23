1. Hardest bug and how I found it
One of the most challenging issues I faced was during the deployment of the AI intake API on Vercel. The
deployment failed because the Edge Function was referencing modules that were not supported in that runtime
configuration. Initially, I investigated the deployment error and identified that the problem was related to the runtime
configuration rather than the frontend calculator. The error specifically mentioned unsupported modules referenced
by api/intake. I reviewed the API configuration and found the Edge runtime declaration. I removed the
unsupported runtime configuration and pushed the change to GitHub so that Vercel could redeploy the application.
After the fix, I verified the project by running lint, type-check, automated tests, and the production build. All 14
automated tests passed, and the GitHub CI checks were green. This taught me that deployment issues can
originate from compatibility between runtime environments and imported modules, even when the application works
correctly in local development.
2. A decision I reversed
Initially, I wanted the plain-English AI intake feature to be the main way users entered their LLM workload details. The idea was to let users describe their usage naturally instead of manually filling in multiple fields.

However, while developing the application, I realised that relying entirely on an external LLM service could make the experience unreliable when API credentials were missing or the service was unavailable. I also wanted users to be able to use the main cost calculator without depending on an external AI service.

I therefore kept the manual workload input form as an alternative and added validation and fallback handling to the AI intake flow. This allowed users to enter their workload information directly and continue using the deterministic cost calculation engine even when AI intake was unavailable.

The trade-off was that the application would have two input paths to maintain, but it improved accessibility and ensured that the core calculator did not depend on an external LLM.

This decision helped me understand that AI should enhance the product experience rather than become a requirement for its essential functionality.
3. How the intake prompt evolved
The AI intake feature in Meterline was designed to convert plain-English descriptions of LLM workloads into structured inputs for the cost calculator.

During development, I focused on making the output predictable because the cost engine requires specific fields such as model selection, monthly request volume, input tokens, output tokens, and workload characteristics. A natural-language response alone would not be reliable enough for these calculations.

I therefore used a structured-output approach in which the AI is expected to return information in a defined format. I also included validation to check whether the generated values follow the expected schema and fall within acceptable limits.

Another important improvement was adding fallback handling. If the AI response is invalid or the service is unavailable, the application should not depend on that response to perform calculations. Users can still use the manual input form. Input limits were also included to prevent excessive or invalid requests from unnecessarily reaching the LLM service.

This approach made the intake feature more reliable and kept the AI functionality separate from the deterministic cost calculation engine.

The main lesson was that a useful AI prompt is not just about getting a natural-language answer. It must produce structured, validated information that the rest of the application can safely use.
4. How I used AI coding tools
I used ChatGPT as an AI coding assistant during the development of Meterline. I used it to help understand
implementation requirements, reason through application structure, troubleshoot errors, improve code, and review
testing approaches. I did not treat generated suggestions as automatically correct. I reviewed the implementation,
ran the application locally, and used automated checks to verify the results. For example, during deployment
troubleshooting, I investigated the Vercel error and corrected the unsupported Edge runtime configuration. I then
verified the change through the production build and CI checks. I also used automated tests to check important cost
calculation behaviours, including caching, batch discounts, downgrade recommendations, prevention of
double-counting savings, and invalid AI output handling. Using AI tools helped speed up development, but reviewing
and testing the generated implementation remained important.
5. Self-rating
Discipline: 7/10 — I worked through the major implementation and testing tasks and completed the deployment
checks, although the development timeline could have been better documented. Code quality: 8/10 — I included
structured validation, fallback handling, and automated tests to improve reliability. Design sense: 8/10 — I focused
on a clean interface that presents cost comparisons and recommendations clearly. Problem-solving: 8/10 — I
investigated deployment and calculation issues and verified fixes instead of relying only on assumptions. Product
thinking: 8/10 — I focused on helping users understand their LLM spending and identify practical optimisation opportunities.