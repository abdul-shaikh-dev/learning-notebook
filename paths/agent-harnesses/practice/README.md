# Agent harnesses offline workshop

Visual companion in the notebook: [Harness architecture boundary](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/agent-harnesses/runtime-boundary). The text traces below stay available for offline use.


This workshop on runtime policy gives the same result every run. It uses a scripted model and two fake business tools that live in memory. You need no API key or cloud account. It makes no network requests and runs no shell commands. It has no tool in the application that reads or writes files. Running Python loads these source files in the normal way.

## Run it

Put `harness_workshop.py` and `test_harness_workshop.py` in the same folder, with Python 3.14 or later installed:

```text
python harness_workshop.py
python -m unittest -v test_harness_workshop.py
```

Some systems use `py` or `python3`. There are no third-party packages.

The demo should show the state `waiting`, then `done` after the demo host explicitly approves the fake note it shows. The list of confirmed notes contains `N1`, and the fake effect count is 1. The script's host approval is there on purpose for this made-up demo. Never treat it as a real service for user approval.

## Read the architecture

```text
Trusted host configuration
  subject / run ID / allowed resources / current write policy
           |
           v
Harness state machine <------ scripted model proposals
  validate → authorize → exact-intent approval → dispatch
           |                                  |
           |                                  v
           |                        FakeStore (same process)
           |                        lesson reads / note receipts
           v
Metadata events + confirmed note IDs
Trusted checkpoint JSON string (sensitive, not signed)
```

The list of proposals takes the place of a model. It does not read the lesson text or make intelligent decisions. `read_lesson` returns bounded, made-up content. `save_note` stores a note and a scoped receipt locally. The fake store can lose its reply on purpose after committing, so you can exercise uncertain outcomes.

`Harness.run()` moves forward until it reaches a final answer, a pause or a stop. Only the trusted host calls `approve()`, and the call must match the current pending fingerprint. `deny()` and `cancel()` stop dispatch. `reconcile()` looks up an uncertain operation. It never sends a fresh save. `checkpoint()` returns JSON in memory. `restore()` validates that JSON against the identity, script and current policy that the host provides.

### Checkpoint versions and result recovery

New checkpoints use schema version 2. They keep the validated final text and stop
reason, as well as the status and receipts. Completed and stopped runs stay
finished after a restore, and showing their result does not run another
proposal. A final answer is still text from the model or script. It does not
prove that a business effect happened.

Version 1 snapshots are still supported through an explicit migration. For a
completed run, the answer is recovered only from the final action at the
verified script position. Older stopped snapshots never stored the reason they
stopped, so they restore with `legacy_checkpoint_reason_unavailable` instead of
a guessed cause. Waiting and uncertain version 1 runs keep their lifecycle and
counters, and need the same approval or reconciliation controls. Saving again
writes version 2. Unknown versions, missing version 2 result fields, final text
that does not match and reasons that do not fit a state are all rejected. This
validation does not make a snapshot authentic. The snapshot must still come from
the trusted host.

## Practise one failure at a time

1. Change an action name to an unknown tool, and check that there are no effects.
2. Add an unexpected argument, and check that it is rejected before dispatch.
3. Propose a lesson outside the allowed set, and check that it is denied.
4. Pause a save and capture the approval fingerprint. Change the note text, and check that the old approval fails.
5. Revoke write permission while the run waits, and check that it is checked again.
6. Set `store.lose_reply_once = True`, approve a save, see `uncertain`, then reconcile. Check that there is exactly one fake effect.
7. Restore a waiting checkpoint into the same fake store. Check that the used step count survives, and that approval must be given again.
8. Use a fake clock to make the run expire before dispatch. Do not add tests that sleep.

## What the tests establish

The suite checks fixed fixtures that cover:

- rejection by the schema and the registry
- resource policy
- the scope of an approval, and using it up
- revocation, denial and cancellation
- proposal budgets
- cooperative checks of elapsed time
- a bounded retry for reads
- reconciling uncertain effects
- fake receipts that are safe to repeat
- checkpoint validation
- keeping events small

A final sentence written by the model is not accepted, on purpose, as evidence of a saved note.

One test puts hostile text in a lesson, then scripts a proposal that is not authorized. It proves that this one proposal is contained. It does not measure how well a real model resists prompt injection.

## Limits that matter

- **One process and one worker.** FakeStore writes the note and the receipt in one method. It is volatile, has no synchronisation and does not survive crashes. There is no database transaction, lease, fencing or distributed locking.
- **Trusted host interfaces.** The constructor, the mutable policy fields, `approve`, `restore` and the fake store are internal teaching interfaces. An approval digest checks that the intent is exactly equal. It is not a signature, a bearer credential for authorization, a reviewer identity or a public authentication protocol. In a real service, pending state must not be open for any client to change.
- **Trusted checkpoint source only.** JSON validation does not authenticate a snapshot. A trusted caller could change counters or receipt references. Production storage needs access control, integrity, confidentiality and atomic version checks. Do not import snapshots written by users or the model as a source of authority.
- **Current host policy on restore.** The host passes the expected run ID, the subject and the current limits. It must keep the original budget contract, unless an explicit authorized change is recorded. The snapshot does not protect that contract from a malicious host. Approved authority is never serialized.
- **How time works.** Elapsed time includes live waiting time before a checkpoint. A captured total duration is restored against a fresh monotonic starting point. In this workshop, offline time between the checkpoint and the restore does not count. A real service needs explicit wall-clock expiry, pause rules and a way to account for crashes. Without protected durable storage, an attacker who can replay an old trusted snapshot can also roll back usage.
- **Cooperative deadlines.** Checks stop future dispatch, but they cannot interrupt a blocking function. A confirmed effect is kept, even if its call uses up the remaining time. Unknown effects stay uncertain through cancellation or expiry until they are reconciled. Stopping work does not prove a rollback.
- **Reconciliation has its own operational needs.** The receipt lookup in this workshop is a trusted operation in memory. Production recovery needs its own bounded, authorized access, and may need an operator when normal task execution has stopped. A missing receipt leaves the question open. It does not prove there was no effect.
- **Small, bounded contracts.** Character limits are not limits on tokens, memory or transport size. The scripted fixture and the fake store are trusted test inputs. The validator is a small handwritten contract checker, not a full JSON Schema implementation.
- **Small events are not a complete audit service.** Events leave out raw note content and raw exception text. Metadata can still be sensitive, and business state and checkpoints can contain drafts. Production policies for access, retention, redaction and integrity are still needed.
- **No arbitrary code execution.** The registry is not a secure sandbox. Adding `eval`, shell execution or an unrestricted file tool would break the current boundary.
- **No claim about LLM quality.** Passing these tests does not certify model accuracy, how useful the tasks are, production security, cloud cost, how external services behave or a real deployment.

Use the operations runbook and the architecture decision template to design those next boundaries before you replace the fakes.


## Focused optional extension (2026-09-27)

From this practice folder, run `python -m unittest test_durable_state.py test_parser_properties.py`. Read the matching lesson for the limits of the evidence and the scope of the extension.

## Integrated persisted-run lab

`persisted-run-lab.md` combines SQLite checkpoints, a note and receipt written in one transaction, and crash recovery. Run `python -m unittest -v test_persisted_run_lab.py`. This shows a local recovery boundary on a single host.


## Reference scope and verification limits

The sources explain the mechanisms they are cited for. The examples and design advice are original to this notebook. The review checked that each reference applies to its lesson. It did not run every source example, or check a production integration or one with a live provider.
