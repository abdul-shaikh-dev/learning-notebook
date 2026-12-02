# Messaging practice: local evidence first

Extract all the flat files together. You need Python 3.14 or later and its bundled sqlite3. You need no pip packages, accounts, broker or network, and nothing sends real emails or payments. From the extracted folder, run:

```text
python --version
python event_lab.py
python -m unittest -v test_event_lab.py
```

The demo should print first=true, duplicate_applied=false, total=7, pending=0, retry action=retry and delay=2. The suite should show 12 passing tests. Record your real output and version. These are supplied reference results. They do not prove that your own extensions pass.

The lab runs real SQLite transactions on a temporary local file. It proves:

- the atomicity of its outbox
- the durable inbox projection
- how it handles stable identity
- rollback
- limited retry classification

It runs one step at a time on purpose. It has no real broker, distributed lease, replicated storage, transport acknowledgement, TLS, real account ACLs, timed retries or external effect. retry_decision returns a policy. It does not provide a scheduling service or a persistent dead-letter queue.

The teaching envelope is strict. It holds exactly id, job_id, type, version and value, and rejects unknown fields. These rules apply:

- version must be the integer 1 (not a boolean or a float)
- identifiers and consumer names are 1 to 128 characters, with no surrounding whitespace
- type is ExportRequested
- value is a signed 64-bit SQLite integer that is not negative

retry_decision needs a real boolean for the transient flag. This is an explicit v1 parser contract. Adding optional fields means changing this parser and its tests, as the schema evolution lesson explains. The way this reference makes JSON identity canonical is specific to Python. It is not a signature format that works across languages.

Read workbook.md for three projects and worked reasoning. Duplicate suppression keeps inbox rows forever only because this dataset is tiny. A real system needs a retention policy that allows for replays. The projection adds made-up values. It does not generate real export files.

## Optional live broker extension

Choose RabbitMQ or a managed broker on purpose, and follow its current official installation docs on your own disposable local environment. Do not use work or production credentials, or a shared cluster. Create a training queue with a unique name, and use only made-up payloads. Configure the documented options for durability, persistence and acknowledgement, and prove what each one really protects. Capture evidence of:

- connection loss before and after the consumer commits
- redelivery
- unknown routing
- denied publisher and consumer actions
- a restart

Do not stretch a restart on a single node into a claim about surviving the loss of a replicated host. Stop and delete only your training resources, and check that no queued data remains. This kit did not run these experiments.

## Cleanup

The temporary databases from the demo and tests are removed automatically. Close a persistent database you created before you delete its explicitly named training file. No script deletes arbitrary directories or works with a broker or a cloud account.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `broker_ack_drill.py`. PASS reports broker redelivery, one inbox row, balance=7 and a drained queue. It makes no claim about durability when the process crashes.

Requirements are Python 3.14 or later, optional Pika, and the isolated loopback RabbitMQ recipe below.
