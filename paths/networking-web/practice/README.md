# Networking and the web practice

You need Python 3.14 or later, and only the standard library. Keep all the files together.

```text
python network_foundation.py
python network_http.py
python network_resilience.py
python -m unittest -v test_network_labs.py
```

Reference outputs

- network_foundation.py: an HTTPS origin tuple, then the address before the TTL expires and None at expiry.
- network_http.py: a 200 lesson, a 307 redirect, a made-up 401 denial and a malformed body in a 200.
- network_resilience.py: status 200 after two modelled attempts, with a minimal trace.

## Limits and safe use

The server binds only to 127.0.0.1, on a temporary port. It runs real local HTTP/1.1 and a controlled read timeout. It does not cover:

- TLS
- public DNS
- CORS or other browser enforcement
- real authentication
- HTTP/2 or HTTP/3
- proxy deployment

The cookies are fixed, made-up values. The DNS, cache and retry utilities are offline models that are incomplete on purpose. The cache leaves out Vary, Age, revalidation and full directive parsing. The TLS tests inspect the configuration only. The retry callback must have its own bounded transport timeout, and no backoff or jitter is supplied. None of this supports a claim about reliability or security in production.

The references implement all three stage baselines. Read project-workbook.md for the requirements, rubrics and reference reasoning. Rebuild the small stages yourself, then compare the outputs. Keep new exercises apart from the supplied verification evidence.

For an optional real-browser drill, use `browser-boundary-drill.md`. It covers a CORS failure and success, a throwaway HTTPS certificate, and how far to trust forwarded headers. Record the actual browser and TLS observations separately from the offline suite.

The primary source sections were reviewed on 2026-09-27. Local test results follow. They say nothing about internet or deployment behaviour that was not run.

Local verification on 2026-09-27: Python 3.14, and 12 regression tests passed. The reference script commands also ran successfully.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `tcp_framing.py`. Its PASS covers valid UTF-8 frames that are split or combined, an empty EOF, a truncated EOF and the 64-byte frame limit.

You need Python 3.14 or later with the standard library, and permission to bind a temporary loopback TCP port.


## Reference scope and verification limits

The sources explain the named mechanisms. The scenarios and lab rules are original teaching examples. The Python labs need version 3.14 or later. Local test results are recorded separately from internet, browser and deployment observations.
