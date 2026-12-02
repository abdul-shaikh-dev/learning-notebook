# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

You need Python 3.14 or later with the standard library, and permission to bind a temporary loopback TCP port.

From the extracted practice folder:

```
python tcp_framing.py
```

Expected: PASS covers valid UTF-8 frames that are split or combined, an empty EOF, a truncated EOF and the 64-byte frame limit.

Read `tcp_framing.py` to follow the order of the assertions. An assertion failure is evidence to investigate. It is not a reason to weaken the expected outcome. Use the changed case in the linked lesson to explain why the outcome follows.

## Cleanup and scope

Sockets and worker threads close whether the lab passes or fails. No server is left running, and no files are written. Reads and accepting connections are limited to three seconds. The newline parser is a teaching protocol. It is not HTTP framing or a production streaming implementation.

## Primary references

The mechanism documentation was checked on 2026-10-02. The run evidence is separate.

- https://docs.python.org/3/library/socket.html

## Run evidence

Run on Windows with Python 3.14 on 2026-10-02, and every bundled assertion passed. This shows the described local mechanism. It does not cover a production deployment.
