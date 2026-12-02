# Data engineering practice

Python 3.14 or later with its sqlite3 module, and only the standard library.
Extract the ZIP. All the files sit flat in data-engineering-practice. From that
folder, run:

```
python pipeline_lab.py --demo
python -m unittest -v test_pipeline_lab.py
```

The demo should print committed, then replay, then orders=2 total_cents=2000.
It uses a temporary database and cleans it up automatically. The eleven tests
use isolated temporary folders and real SQLite transactions. They check:

- replay
- a conflict in content
- a later duplicate that rolls back the earlier new rows and the run marker
- invalid rows that leave the state unchanged
- exact headers
- duplicate source IDs
- empty batches
- byte and row limits
- literal parameter binding
- quoted CSV

For practice that keeps its data, in your own extracted folder:

```
python pipeline_lab.py sample_orders.csv practice.db sept-01
python pipeline_lab.py sample_orders.csv practice.db sept-01
```

The first run commits. The second replays without adding rows. Inspect the
identifiers, count and totals with `reconcile`. A successful CLI status alone
does not show that the stored data is correct. After you close the program and
review your evidence, remove **only your practice.db**.

## Contract and projects

The CSV headers must be exactly order_id, customer_id, occurred_at,
amount_cents, in that order. The file is UTF-8, bounded to 256 KiB and 1000
rows, with a strict field count. IDs use 1 to 64 characters from ASCII letters,
digits, _ and -. Source order IDs are unique. Timestamps are valid UTC instants
at whole seconds, ending in Z. The amount is integer cents, not negative,
written with 1 to 12 digits, in one made-up currency with two decimal places.
There is no real personal data. Input with only a header is a valid empty
batch. Refunds and other currencies need a new contract, instead of quietly
accepting negative values or mixed units.

1. Foundation: write contract.md and a parser yourself. Test quoted CSV,
   malformed headers, amounts and timestamps, and an empty batch. Predict the
   totals first.
2. Intermediate: build the transactional importer and the batch fingerprint
   yourself. Test an existing order that appears after a new row. Neither that
   new row nor its marker may commit. Explain what a fingerprint of the exact
   bytes means.
3. Advanced: add one extension you choose, such as versioned currencies,
   revisions by event day or historical dimensions. Reconcile the keys and
   amounts, and document a failure and recovery scenario. Add your own tests
   for the extension.

## Integration boundaries

SQLite is the baseline that runs. sql-server-bridge.sql is a reviewed, optional
T-SQL schema that goes with it. It was **not run** in this task, and it includes
no Python adapter. SQL Server needs an external driver, an isolated target,
authentication you choose, transaction and race tests for that target, and safe
cleanup. No credentials belong in this public notebook.

The reference assumes one local process, and a trusted compatible database.
BEGIN IMMEDIATE and uniqueness coordinate its SQLite writes. Production
connectors, consumers on many hosts at once, CDC, passing on deletions, Airflow
scheduling, lateness in streams, scale and failover are separate integration
exercises. It makes no claim to survive power loss.

Changing the exact input bytes for the same batch ID is a conflict, even if the
parsed rows look the same. The source and target paths must differ. Setting up
the schema is separate from each transaction of data and marker. An empty target
may have its schema set up by a failed first transaction, but no business rows
or marker are committed.


## Reference scope and verification limits

The local CSV and SQLite exercises need Python 3.14 or later. SQL Server 17 documentation and Airflow concepts support the optional extensions. Their connectors were not run locally.
