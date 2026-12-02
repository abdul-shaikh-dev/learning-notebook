# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

Requirements are Python 3.14 or later inside an existing Linux or WSL distribution with /proc mounted. No sudo is needed.

From the extracted practice folder, run:

```
python3 linux_fd_drill.py
```

Expected result: the JSON shows EMFILE reached, before=after_cleanup and reopen=ok. PASS confirms the limits apply only to the child. Running it directly on Windows reports SKIP.

Read `linux_fd_drill.py` to follow the sequence of assertions. A failed assertion is evidence
to investigate. It is not a reason to weaken the expected outcome. Use the changed case
in the linked lesson to explain why the outcome follows.

## Cleanup and scope

All descriptors belong to the child and are closed in `finally`. The parent never changes its resource limits. The script writes no files and needs no elevated privilege. Exact counts depend on the descriptors the child inherits. Running it directly on Windows gives a skip, not Linux evidence. Run it inside your existing WSL or Linux environment to see how the kernel behaves.

## Primary references

The mechanism documentation was checked on 2026-10-02. Evidence from running it is kept separately.

- https://docs.python.org/3/library/resource.html

## Execution availability

The authoring host's WSL list held only Docker Desktop service distributions, not a Linux distribution for a user. The source was checked for syntax, but the Linux kernel drill was not run. No distribution or service was installed.
