# SQL Server and T-SQL practice

Read the twenty-eight lessons in Learning Notebook. The browser is a reader, not a SQL engine.

1. Connect SSMS to a local or training SQL Server instance.
2. Read and run `setup.sql`. It creates LearningNotebook only if it is missing, then fills session-local temporary tables. It drops no permanent table and no existing database.
3. Keep the same query window open. Run each lesson's exercises there, or append `solutions.sql` in the same window. A file or window you open separately may have its own connection.
4. For a fresh fixture, open a new query window and run setup. Running setup again in an existing session does not duplicate its rows or reset your edits.

All data is made up, and all amounts use one unnamed currency. There are four customers, five orders totalling 390, and six payments totalling 285. Payments for known orders of 265, plus an orphan of 20, reconcile to 285. The net outstanding is 125. It is made up of an underpayment of 10, a missing payment of 120 and an overpayment of 5.

The staged orphan is there on purpose. SQL Server does not enforce foreign keys on temporary tables, so setup includes an explicit check of the order and customer relationship. A production design should use permanent constraints and a governed staging process.

The solutions run a DELETE demonstration only against a dedicated temporary work copy, and they roll it back. The procedure and index demonstrations in the reader are optional and affect only session-local objects. Run the transaction demonstrations with no transaction already open.

Verification: the foundation and import fixtures were run on SQL Server 2025 Express 17.0.1000.7 on 27 September 2026. See engine-verification.md for the observed results, the temporary database-context adaptation and the limits. The Microsoft Learn references are listed in path.json and the reader.


## Three assessed stages

The first twelve lesson IDs stay as Foundations. Nine Intermediate and seven Advanced lessons add these topics:

- modelling
- APPLY and set comparison
- views, functions and triggers
- precise window frames
- reshaping, recursive queries, text and dates
- indexing and statistics
- procedure ownership
- incremental loads
- JSON, MERGE and temporal tables
- Query Store
- optimistic concurrency and deadlocks
- permissions and migrations
- backup and restore
- the import capstone

Each stage has exit criteria and a project with requirements, a rubric and a worked solution. Completing a lesson does not prove that you can work on your own. Produce the required outputs and explain your choices.

## Advanced made-up import

After setup.sql, run advanced-lab.sql and advanced-solutions.sql in the **same query session**. Run the solution twice without resetting that session. It changes only temporary objects. It does not change any permanent application schema, permissions, database settings or Query Store plans.

This dataset is separate from the foundation payments. Six raw rows reconcile as three accepted, one exact duplicate, one orphan and one invalid amount. The first run inserts three events totalling 215, and the replay inserts zero. Five known orders total 390, and the net outstanding is 175.

The conflict policy is cautious on purpose. Different amount strings under one key are quarantined, even if they could parse to an equal amount. Valid amounts are converted to decimal(12,2), with scale rounding. Strict validation of the source scale would be an extra requirement. A conflict found after an earlier accepted import needs a governed correction or reversal process. Quarantine does not remove earlier ledger history.

The reader's Query Store queries only read data, and they can need permissions. The deadlock schedule and the retry solution are reasoning and pseudocode. They are not scripts that cause blocking. Concurrency across sessions needs a shared sandbox that a trainer sets up, because local temporary tables do not test that behaviour.

The dedicated concurrency and Query Store labs were also run on SQL Server 2025 Express. engine-verification.md records the results, and the Query Store lookup defect that testing found and fixed. Crash recovery, production permissions, migrations and the optional extensions need separate verification.

## Opt-in advanced engine practice

Read concurrency-lab.md before you change the setup opt-in flag. It gives you:

- an isolated database you can throw away
- separate A and B schedules for isolation, lost updates and deadlocks
- a Query Store lab before and after an index
- assertions and guarded cleanup

Run only one numbered session block at a time. The recorded run evidence is in engine-verification.md. When you repeat it, record your own engine, build and settings. Run rounding-lab.sql separately to see raw 1.004 and 1.005 become 1.00 and 1.01 under the deliberate rounding policy.

## Maintainer regression check

From the repository root, run `python -B tests/sql-conflicts.py --server .\SQLEXPRESS` against an authorised local training instance, with Windows authentication and `sqlcmd` on PATH. This check uses connection-local temporary tables in `tempdb`, and it does not create or change permanent databases or tables. It checks the baseline import, an idempotent replay, and differences in raw amount text, including trailing spaces. The amount comparison uses byte length and bytes. That avoids the collation and padding rules that would make ordinary SQL string equality too loose for this policy.

## Optional permanent-schema extension

Read `schema-permissions-lab.md` before you run `schema-permissions-lab.sql` in a database you can throw away. It adds a real foreign key, a repeatable expand and backfill of a nullable column, and a read-only role. You need a separate limited user to see a write being denied. Use `schema-permissions-cleanup.sql` only after you confirm who owns the objects. These permanent objects are separate from the main session-local fixtures.


## Reference scope and verification limits

The lessons target SQL Server 2019 or later and cite the SQL Server 2025 documentation, version 17.x. Selected downloadable labs ran on SQL Server 2025 Express 17.0.1000.7, and engine-verification.md lists the exact coverage. Other snippets were checked against sources but not run. Do not assume that Azure services use the same default isolation settings.
