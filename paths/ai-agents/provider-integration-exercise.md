# Optional real-provider integration

`provider_scaffold.py` only builds an explicit Responses request, and accounts for the recorded token usage. The tests use made-up usage, and prove only that the schema is built and the arithmetic is right. They do not prove that the provider is compatible, the task quality or the billed cost. No credentials, SDK or live calls are supplied.

Choose a model that is currently supported, and record the date you reviewed the documentation. Implement a transport in a separate program that you opt into. Keep credentials on the server, out of fixtures and logs. Then:

- Match function calls by call ID, and validate the arguments again.
- Apply resource authorization, bound the observations and return the function-call outputs.
- Handle refusals, incomplete responses, errors and multiple calls explicitly.
- Never dispatch a tool only because the schema passed.
- Apply the host's deadlines and total budgets before each further request.

Run the existing evaluation cases offline first. Run a fixed, made-up held-out subset only when the operator chooses to spend money. Record the model identifier, the prompt and schema revisions, the case ID, the outcome rubric, how much repeated runs vary, latency, raw token usage and a redacted trace. Record current pricing and its date separately. The scaffold's estimate uses two rates. It ignores discounts for cached tokens, charges for tools and other pricing tiers. Reconcile against real billing, instead of claiming a cap from estimated tokens. Compare the fixed policy tests and the outcomes with a real model in separate tables.

Optional original readings:

- [ReAct](https://arxiv.org/abs/2210.03629), on interleaving reasoning and actions
- [Toolformer](https://arxiv.org/abs/2302.04761), on training a model to learn tool use
- [RAG](https://arxiv.org/abs/2005.11401), on retrieval-augmented generation
- [AgentBench](https://arxiv.org/abs/2308.03688), on evaluating agents across several environments

Compare their tasks, data, metrics and limits. These papers say nothing about your application's authorization, or about a provider's quality today.

Protocol source: [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling), strict mode and function-call outputs, reviewed on 2026-09-27.
