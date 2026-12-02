# Local investigation runbook

The learner running this experiment owns the test. It targets only 127.0.0.1:8891, and sends 20 requests through four closed-loop workers. Each request has a client timeout of 3 seconds. No credentials or external services are involved.

1. Run the analysis tests and the loopback integration test.
2. Start service.py. In another terminal, run load.py --profile healthy. Record the elapsed seconds, the requests per second achieved, p50 and p95, the counts and the rows.
3. Run --profile slow. Every fifth numbered request sleeps about 150 ms instead of 10 ms. Compare the distribution. Scheduling by the OS may add noise.
4. Run --profile fail. Every fifth request returns 503. Check that 4 of the 20 requests failed. Failed requests count even when they are fast.
5. For recovery, run healthy again and compare the same sample model. Stop the service with Ctrl+C.
6. Record the environment, the commands, the output you observed and the limits. No real database, distributed context, collector, exporter, paging system or production capacity was tested.

When no data is available, reliability is unknown. Do not report it as 100%. Investigate errors from a local service that is unavailable separately from HTTP 503 outcomes. Do not copy this bounded demonstration into an uncontrolled load test on production.
