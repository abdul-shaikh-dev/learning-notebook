# React, .NET and SQL release walkthrough

Visual companion in the notebook: [Browser, proxy, API and database topology](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/delivery-operations/web-topology). The text traces below stay available for offline use.


This integration exercise uses your own implementations from `react`, `dotnet` and `sql-server`. You build the complete stack yourself. The separate release_app.py kit runs straight away with standard Python. It is not evidence that this stack is deployed or authenticated.

## Topology and prerequisites

```text
Browser HTTPS → reverse proxy or static host → React dist files
Browser /api/* → reverse proxy → ASP.NET Core API :8080
API → private SQL Server database, with a restricted runtime identity
Separate migration runner → same database, with reviewed schema permissions
```

Use made-up data, a staging database kept for this work, and loopback publishing for local containers. Choose same-origin /api routing, or review the CORS, cookie and token policies explicitly for separate origins. The database has no port facing the browser. Configure TLS and trust in forwarded headers in the proxy you choose. Do not accept forwarded headers that any client can send.

## 1. Build the real frontend

Extract the React kit into `integration/react`, then run:

```powershell
cd ./integration/react
npm ci
npm test
npm run build
```

Record the Node and npm versions, the lockfile, the commit and the hashes of the output files. The stock React kit uses a local demo Loader. For this integration it needs a real /api adapter, plus validation at runtime and error handling. Build and test that before you make claims about behaviour from the browser to the server. Its default route uses a query parameter, so it needs no fallback for nested SPA paths. If you add path routes, configure only the UI paths to return the shell, and keep the API's error statuses as they are.

## 2. Create and publish the API

From `integration/api`, download task-api.cs from the .NET kit as the starting source:

```powershell
dotnet new web -n PracticeApi -f net10.0
Copy-Item ./task-api.cs ./PracticeApi/Program.cs
dotnet build ./PracticeApi -c Release
dotnet publish ./PracticeApi -c Release -o ./out
```

The starting API keeps data only in memory and has no authentication. Complete the .NET assessment for a persistent store and authentication. That means the SQL Server EF provider or parameterised SQL, a scoped context or service, a persistent concurrency token, owner filtering, cancellation and real bearer validation. Keep the HTTP acceptance contract, and add database integration and denial tests against the real provider. The SQLite TestHost extension is a useful bridge, but it does not establish SQL Server isolation or real token validation.

Create a Dockerfile in this separate `integration/api` folder:

```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY out/ ./
ENV ASPNETCORE_URLS=http://+:8080
USER app
EXPOSE 8080
ENTRYPOINT ["dotnet", "PracticeApi.dll"]
```

Then run `docker build -t notebook-api:reviewed-local .`. Review and pin the checked base digest, and confirm that the runtime does not run as root. This sample image is an example of packaging the runtime. It is not the repository's Python Dockerfile.

## 3. Review the database, configuration and migration

Use a SQL Server database kept for this work, set up through your local or staging administration process. Using the container requires accepting the licence explicitly and supplying administrator credentials locally. Do not paste them into this document. The API should use a separate identity, limited to the reads and writes it needs. SQL Server schema permissions belong to a reviewed migration identity, not to the normal API.

For a .NET project with EF Core SQL Server, matching EF and tool versions, and reviewed migrations:

```powershell
dotnet ef migrations script --idempotent --project ./PracticeApi --output ./artifacts/migrations.sql
```

Create the artifacts directory first. Inspect the SQL, the locks, the expected schema before and after, and what it means for a rollback. Apply it only to the named staging database, with an approved database tool and identity. This idempotent-script example is specific to SQL Server, and SQLite does not provide the same feature. Test the old and new API versions against the expanded schema, and backfill made-up data. Leave the destructive contract step for a later release, after you have evidence of compatibility.

Map the configuration key your API uses (for example ConnectionStrings__Tasks) to a private runtime secret reference. The stock API stores data in memory, so adding a connection-string environment variable does not change that. Configure the real issuer, audience and trusted keys through the identity provider you choose. Prove in staging how it handles accepted, expired and wrong-audience tokens. Never ship these credentials in Vite environment values, because those values appear in client assets.

## 4. Deploy a candidate and prove the user journey

Package the exact React dist and API image you checked, and record how their digest, source, config and schema fit together. Start the candidate behind the staging proxy, with database access on the private network. Probe the process's liveness and real database readiness. Then run this flow with made-up data:

1. Load the React screen from the staging origin and inspect where API calls go.
2. Create a note or task with a unique name through the real adapter, and record the returned ID and version.
3. Read and update it as its owner. Assert that another user cannot read or write it.
4. Reload the UI or a direct link, and check that the server state lasted.
5. Restart the API and repeat the read from a fresh connection.
6. Send a stale version and check that you get the intended conflict status.
7. Compare the errors and latency attributed to the release over a declared window of eligible requests.

If the candidate is not ready, fails the ownership check or loses state, stop promotion. Do not turn off probes or tests to finish the walkthrough. Record the environment, the timestamps and the real requests and results, without credentials.

## 5. Rollback, restore and incident drills

Keep the previous React build, the previous API image and a compatible schema. Switch routing back to those exact approved artifacts, then repeat the smoke checks on known records and ownership. This counts as real evidence of an artifact rollback only when different artifacts ran. Changing only a version label is a simulation.

Separately, capture a supported SQL Server backup chain that suits the recovery model. Restore it into a new, isolated database. Run integrity and schema checks, and check the made-up record values through a compatible API. Measure the restore time and the interval of missing writes, and plan a controlled cutover and reconciliation. Reverting a binary does not bring back dropped columns, or recover transactions made after the snapshot.

For an incident drill, simulate a reviewed failure of a staging dependency or configuration. Stop any further rollout, assign a lead and record observations. Choose a compatible rollback or a fix to the dependency, and check that users recover. Choose one improvement, name its owner, and specify a test that would show whether it worked.

Primary references:

- Microsoft .NET container tutorial: https://learn.microsoft.com/en-us/dotnet/core/docker/build-container
- EF migrations: https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying
- Trusted proxies: https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/proxy-load-balancer?view=aspnetcore-10.0
- SQL recovery: https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/restore-and-recovery-overview-sql-server?view=sql-server-ver17

Applicability was reviewed on 2026-09-27. This runbook was inspected, but it was not run as a full stack.
