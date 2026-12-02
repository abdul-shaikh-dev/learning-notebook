# Verification record, 2026-09-30

Run locally on Windows with Python 3.14.0:

- `python telemetry.test.py`: 7 checks passed. They cover nearest rank, not changing the input, invalid values, empty data treated as unknown, the good-event boundary with fast failures, burn rate and status validation.
- `python integration.test.py`: the real loopback HTTP check passed for 200 and 503 outcomes and the injected slow response. Its child server was stopped after the run.
- `python benchmark.py`: equivalent outputs were checked for 5,000 records and 1,001 queries. Seven batches of lookups alone were measured. One run had a linear median of about 87.3ms and an indexed median of about 0.030ms. Building the index is left out, and these numbers depend on the environment.
- `python -m cProfile -s cumulative benchmark.py`: run. The linear lookup generator took most of the captured workload. The profiled timings were not used for the benchmark claim.
- Three real loopback load runs, with four workers and 20 requests each, were run, and the server was stopped. The healthy profile's p95 was about 104.9ms, the slow profile's about 151.5ms, and the fail profile's about 94.9ms. Each run had 20 observations, and fail returned four 503s. The healthy profile still had four measured durations over the example 100ms threshold. That shows the delay built into the service is not the whole duration the client sees, and a profile's name does not guarantee an SLO. The slow profile lowered the throughput achieved in this closed-loop test.

No production database, OpenTelemetry SDK or collector, real distributed context, backend retention, alert delivery or test of production capacity was run. The duration estimator is nearest rank, and 20 observations do not show a stable population tail. Injecting a local sleep as a fault does not prove the root cause of a real dependency problem.
