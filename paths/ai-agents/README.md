# AI agents: offline practice

Visual companion in the notebook: [Agent loop and execution boundary](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/ai-agents/loop). The text traces below stay available for offline use.


This 24-lesson path starts with AI vocabulary. It then builds up tool
boundaries, state, grounding, failure handling and evaluation. It does not call
a model.

## Run the workshop

Download `workshop.py` and `test_workshop.py` into the same folder. Use Python
3.14 or later, with only the standard library:

```text
python workshop.py
python -m unittest -v test_workshop.py
```

The demo prints a completed result that cites SQL-07. The 23 tests cover:

- accepted and rejected inputs
- allowlisting
- bounds on observations
- asking for clarification
- running out of budget
- tool and source failures
- conflicting evidence
- whether citations come from the evidence

You need no credentials, package installs, cloud setup or network access. These
are local application tests. They are not measured evaluations of a model.

## What is real and what is simulated?

| Component | Implemented here | Not established here |
|---|---|---|
| Decision source | Prepared proposals from `ScriptedSource` | Understanding language, or planning |
| Search | Word matching over three made-up public records | Embeddings, production retrieval quality or integrated authorization |
| Executor | One allowlisted `search_lessons` operation | Running any tool, or an OS sandbox |
| Validation | Exact fields, bounded strings, result shapes and citation IDs | Truth of meaning, whether a source can be trusted, or full security |
| State | One run's accepted evidence and event summaries | Durable recovery, or memory across users |
| Budget | Maximum number of proposals | Wall-clock deadline, cancellation or live token accounting |
| Approval | Unknown tools and extra approval fields are rejected | A production approval service with authentication |
| Evaluation | Fixed mechanics, and a starter for designing cases | A real model's success rate, latency, cost or resistance to injection |

## Follow the boundary

```text
prepared proposal (or a future real model adapter)
                 |
                 v
         trusted proposal validator
                 |
       allowed tool and arguments?
           /              \
         yes              no -> invalid / denied
          |
     search_lessons
          |
   validate bounded observation
          |
   accepted evidence in run state
          |
    next proposal or terminal result
```

The final statuses mean different things:

- `completed`: a bounded final answer cited IDs that were observed. This does
  **not** show that its claims are supported. One test shows, on purpose, an
  unsupported answer passing the mechanical citation check.
- `needs_input`: a question asking for clarification. No work that depends on
  it continues.
- `incomplete`: the script explicitly reports that there is not enough evidence.
- `invalid`: a malformed proposal, arguments or final answer.
- `denied`: a request for an unknown tool was blocked before it ran.
- `failed`: the decision source or the tool failed, or the evidence broke its contract.
- `budget_exhausted`: no final proposal arrived within the allowed count.

The executor records event types instead of raw exception text. This closes one
path for leaks. It does not guarantee that logs are redacted in general. The
returned evidence and answers can still contain source text, and a real
application needs privacy controls for them. The local collection is made up and
public.

## Three projects

1. Trace a successful lookup and a case with missing evidence. Label the
   proposals, the evidence of what ran and the final claims. Explain why a
   script is not a model.
2. Add invalid and unauthorized requests, and prove they cannot reach the tool.
   Design an imaginary approval flow without adding external actions.
3. Expand `evaluation_cases.json` into a release review. Cover the task
   criteria, fixed checks, a rubric for meaning, held-out data, calibrating the
   judge, a version bundle, a gradual release and the limits of a rollback.

The online path and the printable study pack include the full requirements,
rubrics and worked design solutions. Try the brief before you compare with the
reference.

## Evaluation starter

`evaluation_cases.json` is a **design dataset**. It is not an automated judge or
a benchmark of a live model. It keeps the task expectations apart from the
scripted mechanics you can run. Do not label a scripted result as an AI accuracy
score.

For a future live run, keep the task and the acceptance criteria. Collect the
real model outputs and the actions that ran, then score each dimension. Check
citations and forbidden actions mechanically. Review whether the meaning is
supported with a clear rubric, and calibrated judgements from humans or models.
Keep some cases, written by someone else, held out. Do not keep tuning on the
whole test set you report.

## Optional live integration checklist

Official OpenAI documentation, checked on **26 September 2026**, separates three options:

- **Agents API:** a managed Codex harness that OpenAI runs.
- **Agents SDK:** a runner inside your application. Your application owns the
  runtime integration, storage and approvals.
- **Responses API:** a direct model integration. Your application controls the
  loop around it and how tools are handled.

Choose the runtime by which responsibilities your application needs to control.
Before you write an adapter, read the current protocol for that runtime. Cover
state, tool calls and results, incomplete responses, refusals, errors and
cleanup. This page gives no untested live API code, and recommends no model
name.

Keep credentials on the server. Enforce the caller's identity, and record access
in tools. Limit destinations and capabilities. Keep external text as untrusted
evidence, not as privileged instructions. Tie any required approval to the user,
the concrete action, the payload and the destination. Before you turn on
external effects, implement deadlines, cancellation, usage accounting and
handling for uncertain outcomes.

Then run evaluations with a real model, and inspect task failures and privacy
risks. Deploy with a compatible version bundle and a rollback plan. A change to
the prompt, the model configuration, a tool schema or the retrieval data can
each change behaviour.

## Sources and scope

- [OpenAI agents runtime comparison](https://developers.openai.com/api/docs/guides/agents)
- [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)
- [OpenAI agent safety guidance](https://developers.openai.com/api/docs/guides/agent-builder-safety)
- [OpenAI evaluation principles](https://developers.openai.com/api/docs/guides/evaluation-best-practices)

The safety and evaluation pages include notices that products are deprecated.
This course uses their general engineering principles. It does not recommend
starting a new Agent Builder or hosted Evals integration. If you choose a hosted
evaluation product, check separately whether it is available and where it is in
its lifecycle.

This material is practice in advanced application design. It is not a complete
AI research course, a professional certification or a production security
assessment.

Text limits apply to the raw strings given, before trimming. They do not bound a
network request before parsing. A live transport needs its own limit in bytes.


## Focused optional extension (2026-09-27)

From this practice folder, run `python -m unittest test_provider_scaffold.py`. Read the matching lesson for the limits of the evidence and the scope of the extension.

## Optional measured provider sample

See `provider-evaluation-lab.md`. Run `python -m unittest -v test_provider_eval.py` offline, then inspect `python provider_eval.py --model YOUR_SUPPORTED_MODEL`. Live requests need `--live` and an API key that you supply locally.


## Reference scope and verification limits

The sources explain the mechanisms they are cited for. The examples and design advice are original to this notebook. The review checked that each reference applies to its lesson. It did not run every source example, or check a production integration or one with a live provider.
