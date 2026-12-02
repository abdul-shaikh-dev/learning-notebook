# Linux and operating systems practice

You need Python 3.14 or later, and only the standard library. Extract the ZIP. All
the files sit flat inside linux-operating-systems-practice. Use `python`, `py` or
`python3`, whichever fits your installation, and use the same one throughout. From
that folder, run:

```
python diagnostic_lab.py
python -m unittest -v test_os_labs.py
```

The demo should print:

```text
path -> configuration
permission -> access
timeout -> lifecycle
bad-row -> application validation
child status=0 output=42
modeled backlog=120
```

The eight tests check:

- the real status of a direct child
- separate output streams
- literal argument boundaries
- the timeout
- invalid teaching bounds
- how diagnostics are classified
- how the modelled backlog grows and drains

The tests use only the current interpreter.

## Projects

1. Foundation: build an evidence notebook covering the working directory, literal
   paths, argument boundaries, stdout and stderr, and statuses. Predict first, then
   run trusted snippets. Record the interpreter version and how the results
   differed from your prediction.
2. Intermediate: write your own runner for trusted children, with limits. Keep a
   nonzero status, keep diagnostics separate, and test a deadline. Add a test that
   proves invalid timeout values do not launch a child.
3. Advanced: write an incident report for the importer, with a timeline, evidence,
   a hypothesis, a minimal fix and a recovery check. Compare a failure in the path
   or configuration with a failure in validating a row. Do the optional Linux
   observations only if you already have a disposable Linux environment.

## Honest limits and cleanup

run_python runs **trusted** Python source. It is not a sandbox for untrusted code.
The supplied snippets print tiny fixed outputs and create no grandchildren.
capture_output is not a general way to limit output. timeout does not prove that
descendants were cleaned up, or that business effects were cancelled. The queue
formula is arithmetic for a constant rate, not a scheduler or a load test.
Classification uses exceptions built in code. It is not evidence of real Linux
permission faults. The portable suite does not run Linux-only commands. You need
no sudo, installation, service edits, ending of arbitrary processes or network
access. The portable demo and tests create no lasting files.

Record which platform commands you really ran. Production security, kernel
resource limits and surviving a crash are still separate integration work.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `linux_fd_drill.py`. The JSON shows EMFILE reached, before=after_cleanup and reopen=ok. PASS confirms the limits apply only to the child. Running it directly on Windows reports SKIP.

Requirements are Python 3.14 or later inside an existing Linux or WSL distribution with /proc mounted. No sudo is needed.


## Reference scope and verification limits

The Linux man-pages explain the operating-system mechanisms. Commands specific to a distribution are optional Linux exercises. The portable examples need Python 3.14 or later, and they do not emulate the Linux kernel.
