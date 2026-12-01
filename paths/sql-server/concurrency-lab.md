# Opt-in two-session and Query Store lab

## Before you start

You need:

- SQL Server 2019 or later, Developer or Express, or another authorised training instance
- SSMS, or sqlcmd with GO support
- permission to run CREATE DATABASE and to change database Query Store settings

Do not run this on a production or shared application database. The fixed database LN_Disposable_Concurrency_20260927 belongs to this fixture only. Setup refuses to run if that name already exists. Check your connection, then set @OptIn=1 in concurrency-setup.sql and run it once. Read all the scripts first.

These labs were run on SQL Server 2025 Express build 17.0.1000.7 on 27 September 2026. engine-verification.md records the observed results and the limits. Treat the schedule below as something to check on your own instance.

## Running the sessions

Open two new connections, A and B, to that database. Run the guard and header first in each tab. Then select only the numbered block for the current experiment. Include the database and ownership guard directly above it, and its GO if there is one. Do not run the whole session file.

Watch the Step result in A, and start B within A's 15-second pause. If you miss the schedule, wait for both sessions to finish. Use ROLLBACK if you need to, then reset and try again. Lock timeouts stop any wait after 30 seconds. Errors must not leave a transaction open. After every experiment, run SELECT @@TRANCOUNT in both sessions. The expected value is 0.

1. **Isolation.** Reset to 100. Start A block 1, then B block 1. Under READ UNCOMMITTED, B sees 150, which A will roll back. Under lock-based READ COMMITTED, B waits for A and then sees 100. RCSI is turned off in this fixture, so do not expect the same blocking in a database with RCSI turned on. This experiment contrasts dirty reads with committed reads. Snapshot isolation is an optional extension. Turning it on does not demonstrate it.
2. **Lost update.** Reset. Start A block 2, then B block 2. A reads 100. B reads 100 and writes 120. Then A writes its stale 110. A asserts a final value of 110, so B's increment is lost. The intended total is 130. Each statement is still atomic on its own. Wrapping the same read and write in a transaction at READ COMMITTED does not by itself give you a safe read-modify-write policy.
3. **Remedy.** Reset. Start A block 3, then B block 3. An atomic `UPDATE Value=Value+delta` serialises these row increments. B waits, then asserts a final value of 130. Explain why this remedy fits an increment, and why it does not solve every business rule that spans several rows.
4. **Deadlock.** Reset. Start A block 4, then B block 4 promptly. A holds row 1 and asks for row 2. B holds row 2 and waits for row 1. A runs at LOW deadlock priority, so it becomes the victim with error 1205, and its first update rolls back. B commits and asserts that both values are 120. Record the error and the transaction count. If the timing misses the schedule, you can get no deadlock or a timeout. Neither one counts as a passed deadlock test.

   As an extension, make both transactions take rows in ascending Id order and run them again. Retry only on error 1205, with at most three attempts. Retry the whole unit that rolled back, not a single write. If you cannot tell whether a commit happened, reconcile the data instead of retrying blindly.

Run concurrency-reset.sql only when both sessions are idle. Never reset during a measurement. Keep this evidence: engine version, timestamps, session IDs, raw outputs, assertions, and whether you saw blocking or error 1205.

## Query Store

When the sessions are idle, run query-store-lab.sql in the same dedicated database. Turn on actual execution plans in SSMS before you run it. The skewed fixture has 10,000 rows, and 100 of them match Category=1. Compare STATISTICS IO and TIME output, and the plans, before and after the Category index.

The script takes these steps:

1. It creates the dedicated LabReadQueryFixture procedure.
2. It runs the procedure five times before the index and five times after it.
3. It flushes Query Store.
4. It requires at least ten successful captured runtime executions.
5. It returns the stored plan and runtime records, filtered by the procedure's object_id.

Filtering by the module avoids a fragile exact-text match, because the engine can parameterise or normalise the SQL. The inspection query cannot count as evidence for the workload.

Query Store and optimizer results depend on the engine, build and settings. Expect captured executions and a correct count. Do not assert an exact plan count, speedup or operator. Compare averages weighted by execution count, for each plan and interval, because an active interval can have several rows. Save the actual plans, the logical page reads and the durations in microseconds. A tiny fixture or cached data can hide an improvement in elapsed time. Use the recorded evidence to explain why the engine chose a scan or a seek.

The lab removes the index and the LabReadQueryFixture procedure at the end. If it is interrupted, inspect those two dedicated objects before you remove them inside this lab. You can also use the guarded database cleanup and create the fixture again. Do not overwrite an existing procedure to run the experiment again.

## Cleanup

Close every connection to the database. Open a connection to master and read concurrency-cleanup.sql. Set its separate @OptIn=1 and run it. Cleanup checks the exact database name and the ownership marker, and it refuses to run while sessions are active. It never uses SINGLE_USER WITH ROLLBACK IMMEDIATE, and it never kills sessions. If the database is in use, DROP fails safely. No other database is removed. If setup stopped before it created the ownership table, investigate this database by hand. Do not weaken the cleanup guard.

## Rounding

Run rounding-lab.sql on its own. The expected raw and normalised pairs are 1.004 to 1.00 and 1.005 to 1.01, and both are accepted. The values bad-amount, blank and -1.00 are rejected. This is the loader's deliberate policy for converting decimal scale. A strict policy on source scale would need separate validation. Rounding an accepted value is not the same as rejecting malformed input.
