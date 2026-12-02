# Full-stack study planner

One flat folder contains the complete React frontend, the .NET API, the SQL
schema, contract tests and the milestone workbook. START-HERE.txt links each
stage.

## Tools and first run

Use the .NET 10 SDK, Node 24 with npm, and Python 3.14 or later. SQL Server with sqlcmd or SSMS is optional.
The API has no login. It serves made-up study records for one user at a loopback address, which only your computer can reach.
The notebook on GitHub Pages is the learning material. Pages cannot host this API.

Terminal A, in the extracted folder:
```
dotnet run --project Planner.csproj --urls http://127.0.0.1:5087
```
Terminal B, in the same folder:
```
npm ci --ignore-scripts
npm test
npm run build
npm run dev
```
Visit http://127.0.0.1:5173. Create an SQL study session of 25 minutes, then
mark it Complete. Vite proxies /api to the loopback API, so in the browser this
route is same-origin. In terminal C, run `python acceptance.py http://127.0.0.1:5087`.
You should see a PASS line for validation and for concurrent stale writes. It
adds made-up tasks, so use a learning instance you own. Ctrl+C stops both
application terminals. Memory mode loses tasks when the API restarts. This is
how stage one behaves, on purpose.

## SQL Server milestone

Create a NEW database named NotebookPlannerLab in SSMS, used only for this
work. Run schema.sql in that database. The API does not create databases or
change schemas, on purpose. Use the exact server and instance name you used in
SSMS, or query SELECT @@SERVERNAME. Replace .\SQLEXPRESS below if yours is
different. Stop the API. In PowerShell, set this local learning connection and
restart:
```
$env:PlannerConnection='Server=.\SQLEXPRESS;Database=NotebookPlannerLab;Integrated Security=True;Encrypt=True;TrustServerCertificate=True'
dotnet run --project Planner.csproj --urls http://127.0.0.1:5087
```
TrustServerCertificate is only a local convenience for a self-signed
certificate. A real deployment needs a verified server certificate, credentials
with the least privilege needed, and secret storage. On Linux, export
PlannerConnection with an SQL endpoint you own and suitable SQL authentication.
Do not commit passwords. Integrated Windows authentication does not work in
every environment.

Check /health, where storage must be sql-server. Run acceptance.py again, stop
and restart the API, and check that the tasks remain. Running SELECT
Id,Title,Minutes,Done,Version FROM dbo.StudyTasks in SSMS confirms the stored
values. The UPDATE puts the expected version in its WHERE clause, so two
competing updates from version 1 cannot both succeed.

## Assessment and the supplied code

The working reference covers create, list, completion, validation, stale
conflicts, logging request metadata and SQL persistence. The workbook asks you
to add filtering, verified login and ownership, idempotent create, trace
propagation, CI and recovery. Those are separate extensions on purpose, each
with acceptance criteria. This reference does not claim them. The baseline
needs no cloud account, real identity provider or paid deployment. Run the
reference checks before editing, then add your own.

## Cleanup

Stop the API and Vite, and clear PlannerConnection in your current shell. Check
the name and contents of your NotebookPlannerLab database in SSMS before you
keep or remove it, and touch only that one. No lesson requires removing an
existing database. You can delete the npm dependencies and build output from
your extracted practice folder. Never publish its credentials.
