# Agent harness architecture decision

Status: proposed, accepted or superseded

Owner, date and bundle version:

## Decision to make

Which runtime boundary are we changing? Examples include adding a real tool adapter, durable checkpoints, authenticated approval, supervised compute or several workers. State the user's need, and why the offline design with a single worker is not enough.

## Trusted and untrusted inputs

Identify the authenticated subject, the current task scope, the model's proposals, retrieved content, tool output, where checkpoints come from and where approvals come from. Draw the boundary that enforces each permission. Do not use a model summary to establish consent or that a checkpoint is authentic.

## Options and consequences

Compare at least two realistic approaches, and include keeping a simple, constrained workflow. Describe the tool semantics, latency, who owns operations, storage, failure recovery and what data is exposed. A managed runtime does not remove application authorization, or responsibility for business effects.

Current official OpenAI documentation separates three options. There is a managed Agents API harness, an Agents SDK runner that the application owns, and a lower-level Responses integration. Check the official runtime guide again before you implement anything. This template does not name a model, a price or whether a product is available.

## State and effect contract

Define the durable run ID, the operation ID, the schema versions, the used budgets, the pending actions and the receipt references. State which changes are atomic, and at which storage boundary. Describe how duplicate delivery, and a response lost after a commit, are resolved. Explain why updating a checkpoint alone does not prove that an effect further down happened once.

## Approval contract

Tie the approval to the subject, the tool, the exact arguments that matter, the destination and the task scope. Define reviewer authentication, expiry, revocation and concurrency. Define how approvals are stored, and the rules for a fresh review after recovery. A digest only helps check equality, unless an authenticated protocol protects the decision.

## Concurrency and time

State whether one worker or several can own a run. If you use leases or fencing, name the protected receiver that rejects stale tokens. Compare-and-swap protects checkpoint updates. External effects still need idempotency or another coordination contract.

Define budgets for proposals, elapsed time, retries and resources. Say whether time spent offline or waiting for approval counts. The starting point of a monotonic clock cannot be serialized as a timestamp that means the same thing everywhere. Define how crashes are accounted for, and stop the replay of an old checkpoint from restoring budget already spent.

## Isolation, data and telemetry

If you add code execution, specify limits on the filesystem, network, CPU, memory, output and lifetime. Keep secrets and business authority outside untrusted compute where you can. Define how you keep data small, which event fields are safe, restricted evidence, retention and deletion. Do not call a function registry inside the process a sandbox.

## Verification and unresolved risks

List the fixed policy fixtures, the tests against real adapters, the concurrency and crash tests, the isolation review and a separate evaluation of model quality. Mark each one as run or planned. Name a failure scenario that could prove the decision wrong, and the owner who will investigate it.

## Rollout, rollback and revisit trigger

Account for mixed versions, old checkpoints, revoked authority and effects already committed. Choose a controlled scope for the release, and a trigger you can observe for stopping or revisiting the design. Rolling back code does not compensate for a business effect.

## Example starting decision

Keep the offline harness with a single worker as a teaching reference. Before adding a real adapter, add an authenticated host identity and a narrowly scoped adapter contract with receipt lookup. Before adding several workers, add protected durable checkpoint versions and idempotent effects. Evaluate fencing at the resource that must reject stale work. Do not add a generic execution tool with network access only to make the demo look more capable.
