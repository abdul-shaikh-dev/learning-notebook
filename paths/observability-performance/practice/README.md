# Observability and performance practice

You need the Python 3.14 or later standard library, and two terminals for the interactive load runs. Extract all the files into the same folder. You need no packages, credentials or paid services.

```
python telemetry.test.py
python integration.test.py
python benchmark.py
python -m cProfile -s cumulative benchmark.py
python service.py
```

In another terminal, run:

```
python load.py --profile healthy
python load.py --profile slow
python load.py --profile fail
```

Stop service.py with Ctrl+C. integration.test.py starts and stops its own server, so do not run it while an interactive server is using port 8891. The target is fixed to loopback, and the load is limited to 20 requests across four workers. The profiles behave like this on purpose:

- healthy responses sleep 10 ms
- in the slow profile, every fifth response sleeps 150 ms
- in the fail profile, every fifth response returns 503

The timings are real elapsed measurements, and they vary with the machine. A nearest-rank percentile over 20 observations is for learning. It is not a stable estimate of a production tail.

benchmark.py checks that the outputs are equivalent, and times seven warmed, repeated batches of lookups. It leaves out building the dictionary. Add a separate end-to-end benchmark before you claim a benefit for indexes used once. It never asserts a speedup threshold that applies everywhere.

- **Foundation.** Define boundaries and interpret percentiles with `python telemetry.test.py AnalysisTests.test_nearest_rank AnalysisTests.test_does_not_mutate AnalysisTests.test_invalid`. Checks of good events come later, in the intermediate SLO lessons.
- **Intermediate.** Compare local distributions, work out how much of the SLO budget is used, and design bounded labels.
- **Advanced.** Write a runbook, measure an optimisation with checks that it stays correct, and document the policy for pipeline loss and security.

What runs: local HTTP from the standard library, duration analysis, fault injection and lookup timing. These are extensions for you, and the scripts do not verify them:

- deploying the OpenTelemetry SDK or collector
- real distributed propagation
- backend retention
- real alert delivery
- cloud infrastructure
- production load

References are linked in each lesson. The primary documentation from OpenTelemetry, Prometheus, Google SRE, Python and MDN was checked on 2026-09-30. Check versioned APIs again before you choose an SDK or a monitoring backend.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `trace_investigation.py`. It prints two measured JSON timelines, one success and one error, followed by PASS for the timeline bounds and the error evidence. Timings vary.

The requirement is the Python 3.14 or later standard library.


## Reference scope and verification limits

The source review dates record checks against the conceptual documentation. The downloadable lab measures behaviour with the Python standard library. It does not use an OpenTelemetry SDK or deploy production monitoring.
