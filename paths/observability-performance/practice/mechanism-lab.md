# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

The requirement is the Python 3.14 or later standard library.

From the extracted practice folder, run:

```
python trace_investigation.py
```

Expected result: two measured JSON timelines, one success and one error, followed by PASS for the timeline bounds and the error evidence. Timings vary.

Read `trace_investigation.py` to follow the sequence of assertions. A failed assertion is evidence
to investigate. It is not a reason to weaken the expected outcome. Use the changed case
in the linked lesson to explain why the outcome follows.

## Cleanup and scope

The worker threads finish, and no service or files remain. The two made-up dependency operations sleep instead of contacting external systems. Spans timed by hand with a monotonic clock show overlap and error evidence. The lab claims no collector, no tracing across processes and no production benchmark.

## Primary references

The mechanism documentation was checked on 2026-10-02. Evidence from running it is kept separately.

- https://docs.python.org/3/library/time.html

## Execution evidence

Run on Windows with Python 3.14 on 2026-10-02, and every bundled assertion passed. This shows the local mechanism described, not a production deployment.
