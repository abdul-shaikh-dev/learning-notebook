# System Design practice

Study entirely offline with the workbook and ADR template. No cloud account, credentials or paid service is needed.

For executable calculations, place capacity_calculator.py and test_capacity_calculator.py in one folder with Python 3.14+ installed:

```text
python capacity_calculator.py
python -m unittest -v test_capacity_calculator.py
```

On some systems the executable is py or python3. The scripts use only the standard library. Import calculator functions into a separate scratch script to vary assumptions. The default run changes no arguments or files.

The reference functions cover daily and peak traffic, payload bandwidth, average work in flight, retained bytes, instance arithmetic, fluid backlog and drain, and SLO budgets based on requests. Finite numeric inputs and domain bounds are validated. Fractional arithmetic uses ordinary floating point, so an error budget may show tiny rounding leftovers. Extremely large values are outside the intended human-scale teaching scenarios.

These boundaries matter:

- A decimal GB is 1,000,000,000 bytes, not a GiB.
- The Little's Law calculation uses consistent long-run means in a stable system. It is not a p99 or a benchmark.
- Instance calculations assume identical, independent capacity and even load. Shared bottlenecks and bursts are left out.
- Backlog arithmetic assumes constant rates. None means a positive backlog cannot drain under the supplied rates.
- Storage excludes backups, transaction logs, compression and temporary space unless modeled separately.
- Error budget counts eligible requests, not downtime minutes.
- Tests verify calculation examples, boundary cases and validation. They do not run a database, distributed system, network load test or security assessment.


## Threat-model extension

Complete `threat-model-worksheet.md` for the booking design. Record which tests were planned and which were run, and repeat it after trust boundaries change.

## Optional booking lab

`booking-lab.md` links a runnable SQLite last-seat race, idempotency replay, injected rollback and outbox relay crash to the workbook timeline. Run `python -m unittest -v test_booking_lab.py`.


## Reference scope and verification limits

The sources explain the cited mechanisms. Examples and design advice are original to this notebook. The review checked that each reference applies to its lesson. It did not run every source example, or check an integration with production or a live provider.
