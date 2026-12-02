# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

You need Python 3.14 or later with SQLite 3.35 or later, and only the standard library.

From the extracted practice folder:

```
python schema_coexistence.py
```

Expected: PASS confirms that the old and new code coexist, that a late write from the old code arrives, that dual writes and the backfill work, and that the old reader fails as expected after DROP.

Read `schema_coexistence.py` to follow the order of the assertions. An assertion failure is evidence to investigate. It is not a reason to weaken the expected outcome. Use the changed case in the linked lesson to explain why the outcome follows.

## Cleanup and scope

The lab uses a new temporary SQLite file and closes it before the directory is removed. It touches no existing release_app data. The contract step breaks the old SELECT on purpose, as an expected assertion. This is real SQLite migration behaviour. It does not test SQL Server locking, EF deployment or a production cutover.

## Primary references

The mechanism documentation was checked on 2026-10-02. The run evidence is separate.

- https://www.sqlite.org/lang_altertable.html

## Run evidence

Run on Windows with Python 3.14 on 2026-10-02, and every bundled assertion passed. This shows the described local mechanism. It does not cover a production deployment.
