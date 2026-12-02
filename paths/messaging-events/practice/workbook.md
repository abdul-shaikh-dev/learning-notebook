# Three messaging projects

Try each requirement before you read the reference. Mark each outcome as run locally, designed on paper, run live (optional) or not yet verified.

## Foundation: contract map

1. Classify GenerateExport, ExportRequested, ExportCompleted and GetExportStatus.
2. Draw an export work queue with two workers, independent audit and notification subscriptions, and the UI states Accepted, Running, Completed and Failed.
3. Trace a message that is accepted but whose confirm is lost, and a commit whose ack is lost. Identify the stable IDs.
4. Decide which messages need persistence, and define a window for retention and usefulness.

Reference: the command asks for work. Requested and completed report different facts. The query reads state. Workers compete for jobs. Subscribers process completion facts independently. A lost confirm leaves uncertainty, so retry with the same event ID. A lost ack after the commit replays into a durable inbox. The broker accepting a message is never enough to show a completed UI state.

## Intermediate: crash-safe local effect

Run the supplied 12 tests. Then add your own test that reopens the database between consuming and marking the outbox. Confirm there is one projection effect. Explain how a transaction rollback protects a crash between the inbox insert and the projection update. Compare two consumers receiving one event. Design limited retries, quarantine for invalid schemas, and controlled replay.

Reference: create_job writes the job and the outbox together. consume writes the inbox and the projection together. Publishing and marking stay separate, so they can cause duplicates. Consumers use separate names. A rejected collision reuses an ID with different content, and must be investigated. Permanently malformed input goes to quarantine straight away. Temporary failures retry until a fixed deadline. The supplied retry policy does not store a retry schedule or a DLQ.

## Advanced: launch and recovery portfolio

Choose a queue or log architecture through an ADR. Estimate the burst of 120/s against 100/s (60 seconds gives a backlog of 1,200). Then estimate steady arrivals of 80/s (an ideal drain of 60 seconds). Plan schema compatibility, ordering for each aggregate, subscriber authorisation and cleaned correlation data. Define stop triggers based on queue age, and who owns repairing dead letters. Design an experiment that restores an old inbox, and a projection rebuild that cannot send real historical email.

Reference: the local SQLite results cover local atomicity and repeated delivery one at a time. Real broker failover, concurrent leases, TLS and ACLs, and production throughput need separate experiments. Restoring stores to different times can replay earlier effects. Reconcile the outbox and inbox histories, and external receipts, before you turn on the relay. Compensation is an action that can fail. It is never a global rollback.

## Evidence ledger

| Claim | Experiment | Observed output | Boundary still untested |
|---|---|---|---|
| One local projection effect for each consumer and event | Duplicate and reopen tests | Fill in the real output | External API and parallel broker behaviour |
| Atomic job and outbox | Inject a failure between the writes | Fill in the real output | Real delivery from producer to broker |
| Limited retry classification | retry_budget test | Fill in the real output | Durable timed scheduler or DLQ |
| Denied broker access | Optional live test of a denied action | Not run at first | Real identity enforcement by the broker |

Assess it. Is every guarantee scoped, every uncertainty visible, and every replay effect controlled? Completing this is practice, not certification.
