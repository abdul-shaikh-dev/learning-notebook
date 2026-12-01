# SQL Server run evidence, 27 September 2026

These fixtures ran against a local SQL Server 2025 Express instance, build 17.0.1000.7, with Windows authentication and sqlcmd. This is evidence for the listed fixtures on that build. It does not certify every lesson snippet, other engine versions or production use.

| Experiment | Observed result |
| --- | --- |
| Dirty read and committed read | B saw the uncommitted 150. It then waited for A's rollback and read 100. |
| Lost update | B wrote 120. A's stale update left 110, so B's increment was lost. |
| Atomic increment | Both increments survived. The final value was 130. |
| Deadlock | A was the victim, with error 1205. B committed both rows at 120. |
| Transaction cleanup | Both sessions ended each scenario with zero open transactions. |
| Decimal normalisation | 1.004 became 1.00, and 1.005 became 1.01. Invalid text, blank and negative input were rejected. |
| Foundation fixture | Five orders totalled 390. Six payments totalled 285. Of these, 265 matched and 20 was an orphan. The net outstanding was 125. The temporary DELETE was rolled back. |
| Import and replay | Six raw rows gave three accepted, one duplicate, one orphan and one invalid. The first import inserted three rows and the replay inserted zero. The ledger total was 215 and the outstanding amount was 175. |
| Query Store | Ten successful measured executions were captured, with two stored plans. The actual plans showed five clustered index scans before the index and five index seeks after it. |
| Logical reads | The measured COUNT queries used 288 reads before the index and 2 after it. Reads for building the index were left out of this comparison. This result on a tiny fixture does not promise a speedup. |
| Negative control | When the measured workload was left out, the new capture assertion failed with error 51406. |
| Database cleanup | The dedicated database was removed, and its absence was checked. No existing user database was changed. |

The two-session harness started B only after it saw A in its scheduled WAITFOR pause. The foundation and import scripts used the same connection. Only their LearningNotebook database context was pointed at tempdb, and all their data objects stayed local temporary tables. The advanced lab used its own dedicated database. Actual execution plans were captured with STATISTICS XML, together with STATISTICS IO and TIME output and the Query Store plan and runtime records.

## Defect found and fixed

The original Query Store lookup compared the exact source text. The engine stored an automatically parameterised form, so the report returned no workload plans. Its existence check used only text, so it could also match its own inspection query.

The fixed lab runs dbo.LabReadQueryFixture and filters Query Store by that module's object_id. It requires at least ten successful captured runtime executions, which the inspection query cannot supply. The temporary lab procedure and index are removed after the report. A deliberate run without the workload proves that the assertion rejects missing evidence.

Reference: [Microsoft sys.query_store_query, object_id and parameterization](https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/sys-query-store-query-transact-sql?view=sql-server-ver17).

This run did not test crash recovery, real least-privilege roles, migrations, rowversion write races or any of the optional lesson extensions. It used an administrative training connection, so it does not establish a production permissions model.

## Added lessons, 8 November 2026

These ran against a local SQL Server 2025 Express instance, build 17.0.1145.4, with sqlcmd and the temporary-table fixture in tempdb. Every example and exercise solution in the four added lessons ran. The result comments in the reader are the observed results.

| Lesson | Observed result |
| --- | --- |
| Views, functions and triggers | The view totals were 150, 200 and 40. The inline function returned 101, 103 and 104. The objects were gone after ROLLBACK. One UPDATE of two rows fired the trigger once and wrote two audit rows. |
| Reshaping, recursion, text and dates | PIVOT and conditional aggregation matched. UNPIVOT raised error 8167 until the name was cast, and then it dropped the NULL email. CROSS APPLY (VALUES) kept it. The calendar CTE showed 4 and 5 January with no orders. |
| JSON, MERGE and temporal tables | OPENJSON shredded two rows, and a strict path raised 13608. MERGE updated 102, deleted 103 and inserted 106. A duplicate source key raised 8672. AS OF read the earlier price. Versioning was then turned off and both tables were dropped. |
| Backup and restore | In a database made for the test, under FULL recovery, a full restore plus a log restore returned three rows. A full restore alone returned two. The database was dropped afterwards. |
