# Delivery and operations lab

Start with the existing JavaScript, TypeScript and React (`react`), C# and .NET (`dotnet`) and SQL Server (`sql-server`) paths, as they suit you. This kit supplies an independent Python and SQLite stand-in, plus a concrete integration runbook for those three technologies. It does not supply a finished .NET API with persistence and authentication, or a production hosting system.

## What runs locally

You need Python 3.14 or newer, and only the standard library. Extract all the files together into a new practice folder:

```powershell
python -m unittest -v test_release_app.py test_release_tools.py test_distinct_artifact_drill.py
python release_tools.py slo --total 10000 --errors 12 --target 0.999
python release_tools.py digest release_app.py
python release_app.py --port 8080 --db notes.db --version v1 --ready-file not-ready
```

The tests pick random loopback ports, create temporary databases and remove them afterward. Running the server by hand creates notes.db in this folder and keeps it. In a second terminal:

```powershell
Invoke-RestMethod http://127.0.0.1:8080/version
Invoke-RestMethod http://127.0.0.1:8080/ready
Invoke-RestMethod http://127.0.0.1:8080/notes -Method Post -ContentType application/json -Body '{"title":"synthetic release note"}'
Invoke-RestMethod http://127.0.0.1:8080/notes
python release_tools.py load http://127.0.0.1:8080/version --count 50
python release_tools.py backup notes.db snapshot-1.db
```

Create the file `not-ready` in this practice folder to make /ready return 503, while /live keeps returning 200. Remove that exact file to recover. Stop the server with Ctrl+C before you replace its database or release.

The service tests cover:

- telling health states apart
- validation and parameterised queries
- a simulated restart and rollback of the release label, with the code and schema unchanged
- independent backup records
- keeping payloads out of logs and metrics
- missing routes

The helper tests cover the budget inputs and arithmetic, hashes, refusing redirects, and the nearest-rank sample percentile. The test suite does not build different binary versions.

Run `python distinct_artifact_drill.py` for a guided exercise with separate source artifacts, without Docker. It makes a reviewed one-line v2 change in a temporary copy of `release_app.py` and records the two different SHA-256 hashes. It runs v1, then v2, then v1 as separate processes against the same SQLite file. It holds v2 at readiness 503 before letting user traffic in, and it checks the note that was kept after the rollback. The JSON reports an SLI for note reads, whose denominator counts only the three `/notes` reads let in. Inspect the script and the output before you claim it is done. It does not measure production traffic or a schema rollback.

## Optional Docker exercise

You need Docker Engine with Linux containers and access to download images. This path's checks did not start a daemon. From this extracted folder:

```powershell
docker build -t notebook-release:v1 .
docker run --rm --name notebook-release-lab -p 127.0.0.1:8080:8080 notebook-release:v1
# Another terminal:
docker inspect notebook-release-lab --format '{{.Config.User}}'
docker inspect notebook-release-lab --format '{{.State.Health.Status}}'
Invoke-RestMethod http://127.0.0.1:8080/version
docker stop notebook-release-lab
```

Expect user 10001:10001. The health status must become healthy after startup. The Docker tests run in a build stage, and the runtime copies only the app. With this run command, the /tmp database is thrown away. Add a writable volume, reviewed separately, and prove its permissions and how it behaves on replacement before you claim persistence. As an assessed extension, look up and pin a checked digest for the base image, because the readable python:3.14-slim tag can change.

For a container rollout, build each reviewed source tree into its own image and record the fixed image IDs or digests. Run the health and user smoke gates, then roll back to the v1 image you kept, against compatible data. Keep the container evidence apart from the Python process drill.

## Evidence and limits

The Python server has no authentication, and it uses http.server, which is not a production web server. Keep it on loopback or the local cluster kept for it. /metrics is JSON counters that include health and metrics traffic. It is not a production exporter or an SLI of eligible users. The load helper turns off proxies and redirects, rejects credentials and fragments, and reads at most 64 KiB of each response. Its focused test proves that a redirect target is not visited. It times requests one after another, within a limit, so it is not a capacity benchmark. The backup restores are SQLite checks with made-up data. They are not SQL Server recovery or disaster recovery on another host. Real TLS, secrets, identity, collectors, proxies, and tooling for deploying and rolling back are still integration work.

ci-example.yaml is an opt-in workflow template for learning, for a new repository with these files at its root. It checks and uploads source files only, and it has no deployment credentials. Opening this kit neither installs it nor runs it. Its current official action tags are readable. For production, pin commit SHAs you have checked yourself, apply upgrades and check runner compatibility. Consult the linked official action repositories when you turn it on.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `schema_coexistence.py`. Its PASS confirms that the old and new code coexist, that a late write from the old code arrives, that dual writes and the backfill work, and that the old reader fails as expected after DROP.

You need Python 3.14 or later with SQLite 3.35 or later, and only the standard library.
