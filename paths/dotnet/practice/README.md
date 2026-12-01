# C# and .NET practice projects

These three source files each replace a generated Program.cs file completely. The SDK generates the project files, so you need no extra package. The repository's check script and release workflow target .NET 10. Use a supported, patched .NET 10 SDK. The package-free sources were first checked with SDK 9.0.318, and release checks now target net10.0.

Download foundation.cs, task-api.cs, acceptance.cs and this README into one directory. Run the commands below from that directory. `Copy-Item` replaces only the newly generated Program.cs files. If those directories already hold your work, choose new project names.

## Foundation project

```powershell
dotnet new console -n Foundation -f net10.0
Copy-Item ./foundation.cs ./Foundation/Program.cs
dotnet run --project ./Foundation
```

Expected output:

```text
2: Practice
3: Review
PASS: 4 foundation assertions.
```

Extend it with a lookup method and an explicit result for a missing task. Keep the title validation in the constructor. Show that an empty collection is handled without throwing.

## Intermediate API baseline

```powershell
dotnet new web -n PracticeApi -f net10.0
Copy-Item ./task-api.cs ./PracticeApi/Program.cs
dotnet run --project ./PracticeApi --urls http://127.0.0.1:5086
```

In another terminal, in the download directory:

```powershell
dotnet new console -n Acceptance -f net10.0
Copy-Item ./acceptance.cs ./Acceptance/Program.cs
dotnet run --project ./Acceptance -- http://127.0.0.1:5086
```

The expected output is `PASS: 11 HTTP acceptance assertions.` When an assertion fails, the acceptance process throws and exits with a nonzero code. The tests create tasks with unique names and do not delete existing records. Stopping and restarting the memory server resets all the data.

The API includes:

- validated title lengths
- bounded pages ordered by ID
- immutable task snapshots
- synchronised state changes
- version conflicts
- structured problem responses
- logs
- a low-cardinality completion counter

You need an external listener or exporter to observe the metrics, because no monitoring backend is set up. The `/health` route reports that the process responds and that memory storage works. It does not report database readiness.

This is a local learning baseline with no authentication, and it keeps data only in memory. Keep it bound to loopback. It does not claim durability, user isolation, distributed coordination or production readiness. The completion endpoint returns 200 with the updated state. The earlier foundation API lesson used 204, so do not combine their acceptance contracts.

## Intermediate practice extension

Replace the store with an EF Core SQLite implementation and a scoped context. Use provider and tool versions that suit your target framework, add reviewed migrations, and keep the HTTP behaviour. Add a real persistent concurrency token. Test that data persists across a restart, and test a rollback from a new context. EF Core needs package restore. The guided project below supplies a separate scaffold that uses packages. Generating and reviewing migrations is still your work.

## Advanced practice extension

Take these steps:

1. Set up real authentication and task ownership, and enforce read and write policies.
2. Pass request cancellation through database work.
3. Separate readiness from liveness.
4. Collect logs and metrics, and publish a release build.
5. Add denial tests with a fake principal, only inside a test host. Then check real token validation in staging.
6. Measure a bounded list query under repeatable load, and write a runbook for migration and rollback.

The path gives the criteria for these extensions. Use the baseline as a starting point and build the extensions yourself.

Opening these files does not install, deploy, set up an identity provider or run a migration.

## Guided SQLite and authorization test host

Download PersistenceChecks.csproj, persistence-api.cs and persistence-checks.cs next to this guide. Run:

```powershell
dotnet run --project ./PersistenceChecks.csproj -c Release
```

The project pins EF Core SQLite and ASP.NET Core TestHost 10.0.9 for .NET 10. It also pins the native SQLite dependency, SQLitePCLRaw.lib.e_sqlite3, to 3.53.3. That avoids an older native library with a vulnerability that NuGet restore reports.

It runs 15 assertions against a temporary SQLite database on disk and an in-process HTTP server. They cover:

- blank input
- anonymous access, which returns 401
- an authenticated user without permission, which returns 403
- an owner creating, reading and writing a task
- a different owner being denied reads and writes
- a stale HTTP version
- data that persists across a host restart
- a failed second audit write, with both the task and audit tables checked from a fresh context
- a version conflict between competing contexts
- a database query that was cancelled before it started

The printed count is the evidence of what ran. The project deletes its temporary database after the host closes. Package restore needs NuGet access. When you upgrade, check the patched package versions together.

The fake header identity exists only in persistence-checks.cs, which creates a Testing host. It does not validate tokens, signatures, issuer, audience or expiry, and it does not integrate with an identity provider. It proves the policy and ownership decisions for known principals. It does not prove that real authentication is secure. No secrets or remote services are needed. Replace that host setup with real bearer authentication in a staging application with its own configuration. Then, before production, test tokens that are expired or have the wrong issuer or audience.

This is a focused guided extension. It does not replace task-api.cs or keep every endpoint from it. It uses EnsureCreated only for a fresh test database you can throw away. It does not use migrations, and it is not a production startup.

Next steps:

- Generate and review migrations in a separate project.
- Add bounded lists filtered by owner.
- Keep the baseline HTTP contract.
- Test malformed inputs and overlapping HTTP writes.
- Add readiness, logging, load evidence and a runbook for migration and rollback.

The query cancelled before it starts checks that the token is passed through. It does not check timing, and it does not interrupt a database operation that is already running. SQLite evidence applies to SQLite. It does not show how another production provider behaves.

## Guided path from the memory API to the advanced service

1. Before you change the store, complete the SQL Server foundation lessons on table grain, primary and foreign keys, joins and transactions. Use `paths/sql-server/README.md` and `setup.sql` for that relational vocabulary. The SQLite scaffold here uses the same concepts with a different provider.
2. Run the memory API and its HTTP acceptance client. Record the contract: title validation, paging, version conflicts and data lost on restart. Run `PersistenceChecks.csproj` separately. Its task and audit test saves the task, fails the second audit write on a unique key, rolls back, and queries both tables from a new context.
3. Replace the memory store in a copy of the API, add migrations, and keep the same HTTP assertions. Test an upgrade of a fresh database and of an existing one. `EnsureCreated` in the scaffold is not a migration.
4. Add owner checks and policies to every read and write. Keep the fake header principal in the test host only. Capture the responses for anonymous, denied, cross-owner and stale writes, plus the restart and rollback evidence.
5. For the advanced project, show the exact code and output for cancellation, readiness, bounded lists, logs and metrics, a release build, the migration review and the rollback procedure. Mark real token validation and production load as unverified until you test them in staging.

Sources: [EF Core transactions](https://learn.microsoft.com/en-us/ef/core/saving/transactions), [EF Core migrations](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/).
