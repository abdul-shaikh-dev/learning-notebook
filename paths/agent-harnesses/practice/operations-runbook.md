# Harness operations runbook and incident exercise

Visual companions in the notebook: [Lost-response and duplicate-effect handling](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/agent-harnesses/idempotent-effects) and [Operational recovery sequence](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/agent-harnesses/operations). The text traces below stay available for offline use.


This is a design exercise for a future service. The downloadable workshop runs locally with made-up state. It does not deploy monitoring, authentication or durable storage.

## State triage

| State | Meaning | First action |
|---|---|---|
| ready | It may ask for the next proposal | Check the task scope and the remaining limits |
| waiting | An exact action waits for a host decision | Show the reviewed operation, and never approve automatically to clear a backlog |
| uncertain | A write may have committed without a usable response | Keep its identity and reconcile the original operation |
| limited | A budget stopped normal dispatch | Report the confirmed partial outcomes and the reason |
| denied or rejected | Policy or the contract prevented dispatch | Explain the boundary that applies, and do not widen it automatically |
| cancelled | The host stopped further work | Keep the receipts and any evidence of unresolved effects |
| done | The script reached a final step | Show confirmed receipts separately from the model's text |
| failed | A known runtime or read failure stopped the run | Inspect the safe category, and who owns retries |

An uncertain effect does not become a known failure because a deadline expires or the user cancels. The reference keeps it uncertain until a matching receipt settles it. It then applies the requested stop to future execution. A real service may model whether execution has stopped and the status of the effect as separate fields.

## Uncertain save procedure

1. Stop new effects for the run. Do not send a fresh save with a new operation ID.
2. Collect the run ID, the subject, the call ID, the tool, schema and policy versions, and the intent fingerprint. Do not show the note text unless it is needed and authorized.
3. Query the source that holds the true receipts, through a recovery path that has its own authorization and limits.
4. If a matching receipt exists, attach it and report the real effect. An expired deadline or a cancellation still stops further ordinary dispatch.
5. If the receipt is missing, conflicting or unreachable, keep the uncertainty visible. In a real system, a missing receipt may come from replication lag or incomplete evidence.
6. Assign an owner and a deadline for escalation. Only the documented recovery policy can authorize a retry, compensation or manual reconciliation.
7. Record the decision and a reference to the evidence. If the behaviour was not what you expected, add a regression case.

## Approval review

Show the subject, run, tool, resource, destination and the arguments that matter. Match the reviewed intent at execution time, and check the current entitlement again. The real approval service must define reviewer authentication, expiry, revocation and protection against replay. The workshop digest gives none of these on its own.

If the arguments change, ask for a decision on the new intent through the product's authorized flow. If resource policy denies the action, approval does not override it. If a checkpoint is restored, the workshop requires a fresh approval on purpose.

## Operational signals

Track these separately: completed tasks, success the user can see, denied actions, validation failures, uncertain effects, the age of approvals, running out of steps, and stops caused by the time budget. A rising rate of rejections can mean attempted misuse or a broken prompt or schema, so look at the context before you change policy.

Use bounded labels, such as tool and outcome categories, for aggregate metrics. Keep run and call IDs in restricted traces or event records, not in unbounded metric labels. Keep raw note text, access tokens and full exception payloads out of general telemetry. Set retention and access roles for events, checkpoints and business state separately.

## Incident exercise: two notes after one user intention

The timeline to investigate:

```text
10:00 user approves note intent I1
10:01 adapter sends operation C2
10:01 external service commits note N1; reply is lost
10:02 harness incorrectly marks failed
10:03 retry generates new call ID C3
10:03 service commits note N2
```

Questions to answer:

- Which component changed the operation's identity?
- Which retry layers ran?
- Was the approval tied to the same intent?
- Did the external service support idempotency or receipt lookup?
- Were the policy and adapter versions recorded?
- Did the UI claim a failure without evidence?

Reference reasoning: keep C2 and its intent, enter the uncertain state and reconcile before you allow another effect. The new call ID C3 does not prove a new user intention. Handle a real duplicate through an authorized business process. Deleting logs or checkpoints cannot fix it. Add tests for a lost response, duplicate delivery, a changed payload and a stale approval.

## Release and rollback exercise

Record a bundle identifier that covers the runtime, tool contracts, policy, prompt and model configuration. Run the fixed policy tests, then a separate representative evaluation with a real model when one exists. Mark tests that have not run as planned.

Use a limited, controlled rollout, with thresholds that the product and operations owners agree. Watch the quality of outcomes as well as error rates. A rollback must keep checkpoints in flight compatible, and keep permissions revoked. It does not undo committed notes. Before you turn on a new adapter, write a plan for effects that already ran and for pending uncertainty.

## Evidence ledger

For each claim, record the mechanism, the test input, the expected and observed results, the version and the limitation. A test with a mock adapter is not evidence of real network behaviour. A unit test with a single worker is not evidence of fencing. A metadata allowlist is not a finished privacy review.
