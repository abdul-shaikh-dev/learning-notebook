# Optional permanent schema, migration and permission lab

Use a training database you can throw away, named `LearningNotebookLab_<suffix>`, where you may create a schema, tables, a role and a contained test user. The scripts check this name prefix before they change anything. This lab changes permanent objects in **the current database**. Run `SELECT DB_NAME()` to confirm it before you start. Do not use a shared or production database. Run `schema-permissions-lab.sql` twice, in one query window or in two. These objects persist, unlike the temporary tables in the main exercises.

## What you should see

- The customer and order join returns Ada and order 101 once after each run.
- The orphan insert raises a foreign-key error, and no order 999 remains.
- `MissingSourceCode` is zero after the nullable expand and backfill.

Review the commented contract step before you make the column required. A real migration needs these things:

- a list of the old writers
- limits on batches and backfill
- a deployment order
- backup and recovery
- a rollback plan

Running this example script again is only a local replay check.

## Permission check

The script creates `ln_lab_probe` without a login and grants it SELECT through `ln_lab_reader`. It then uses `EXECUTE AS USER` to check one visible row and a denied INSERT, which raises error 229. Its catch block reverts the impersonation before it checks the error. Record both outputs and confirm that order 998 is absent. The script creates no login and no password. Do not grant write permission to make the negative test pass.

## Cleanup and evidence

Clean up with `schema-permissions-cleanup.sql` only after you check its names and confirm that you own this database. The cleanup removes the test membership and the user before it drops the role. If other objects refer to this schema, inspect them and agree the cleanup with their owners.

Record the engine version, the database, the outputs of both runs, the foreign-key error, the permission denial, the migration order and the cleanup you actually ran.

On 30 September 2026, this optional script ran twice on a local SQL Server 2025 Express 17.0.1000.7 instance, in a database with a unique name made for the test. Both runs returned one row for Ada and order 101, foreign-key error 547, zero missing SourceCode values, one visible order for the limited user, and INSERT denial 229. The guarded cleanup succeeded, and the database was dropped. This verifies only that local engine run. Repeat it and record the results in your own environment.

Sources: [Microsoft Learn foreign keys](https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints?view=sql-server-ver17), [ALTER TABLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-table-transact-sql?view=sql-server-ver17), [GRANT schema permissions](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-schema-permissions-transact-sql?view=sql-server-ver17).
