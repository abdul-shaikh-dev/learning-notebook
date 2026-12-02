# Persisted run and effect recovery lab

Run `python -m unittest -v test_persisted_run_lab.py` from this folder. The tests use temporary SQLite files and the existing scripted `Harness`. They call no model and no external tool. Read `persisted_run_lab.py` beside `durable_state.py` and `harness_workshop.py`.

The exercise joins two boundaries that were separate before. `StateStore` saves the harness checkpoint with a version check. `SQLiteEffects` commits a note together with its receipt, which records the caller, run and call. A simulated lost reply leaves the harness uncertain. After both stores are closed and reopened, recovery looks up the receipt and reconciles before the script moves on.

One test crashes before the uncertain checkpoint is saved. The old waiting checkpoint is recovered, and the receipt that was already committed is found. The host then changes the trusted checkpoint to uncertain, so it can be reconciled. No second note is written. A separate test retries with the same key. It gets the existing receipt back, and a changed fingerprint is rejected without another note.

Predict and explain all three tests:

- a lost reply, with the uncertain state saved
- the effect committing before the checkpoint is saved
- a waiting run with no receipt

Approval is never serialized. The last case stays waiting, and needs a fresh approval from the trusted host. You can trust this local lookup only because the note and the receipt share one SQLite transaction, and the test uses one host. A missing receipt here does not tell you anything about an unknown effect at an external provider.

The checkpoint and the effect are still two commits. The recovery probe closes the crash gap shown here, but this is a teaching model with a single worker. It has no leases, no fencing between concurrent hosts, no authenticated checkpoint storage and no expiry across offline time. To extend it, test two host processes that try to resume the same run. Design a lease or ownership protocol before you claim it is safe with several workers. Record which rows and status changes each test really observes.
