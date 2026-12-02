# Release evidence workbook

Visual companion in the notebook: [Source-to-user release checks](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#topic/delivery-operations/release-contract). The text traces below stay available for offline use.


## Foundation: observable local service

Record the Python and tool versions and the local test outcomes, including the limited case where the artifact fails to start. Draw the path from source to tests, then the artifact, the config, the process and a user request. List the loopback and data boundaries, and one invariant. Capture /version, /live, /ready, and creating and reading a made-up note. Explain what the checksum proves and what it does not.

## Intermediate: candidate and rollback

Run `python distinct_artifact_drill.py` first. Record the two source hashes, the candidate's denied readiness, the SLI counts for the note reads let in, and the note kept after the rollback to v1. Explain why the unchanged SQLite schema allows this rollback.

Record whether Docker is available. If it is not, mark the commands as reviewed only. If you opt in, build the real Dockerfile and inspect its user and health. Run v1 and a compatible v2 image changed separately, and record the image identities and the smoke results. Classify the application, config and schema changes, and say whether a rollback is possible. Optionally, complete the React, .NET and SQL integration plan after its language and data prerequisites. Never label the Python stand-in as the full stack.

## Advanced: operational packet

- SLI: eligible events, good outcome, source, window, target and which release it is attributed to.
- Workload: environment, arrival model, payload, dataset, count and concurrency, errors and latency samples.
- Recovery: snapshot identity and time, the isolated target, integrity and business assertions, the observed recovery time and the missing writes.
- Incident: time, observation, decision and effect, in order. Keep the observed cause apart from any hypothesis.
- Release record: source, artifact digest, config revision, schema range, gate, previous artifact and recovery owner.

At a 99.9% success target, 10,000 eligible requests allow 10 bad outcomes. Twelve bad outcomes go over that budget by 2, and use 1.2 times the allowance. The counter interval from 100/2 to 220/5 is 120 requests and 3 bad. That gives 2 requests a second and 2.5% bad over 60 seconds. A snapshot that holds A, taken before B was written, restores A and not B. The test that restarts the same code with the v1 and v2 labels proves only persistence while the schema is unchanged. A rollback between truly different artifacts is a separate exercise.

For each claim, write the mechanism, the named check that ran, the observed result, the environment and runtime, the boundary that is untested and the next experiment. These results describe the lab. They do not certify a production system.
