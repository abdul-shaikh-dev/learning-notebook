# Python staged practice
Use Python 3.14 or newer. Download all four .py files into one folder. There are no external dependencies.

Run these commands in order: `python foundation_project.py`, `python intermediate_project.py --demo`, `python advanced_project.py --demo --workers 2`, then `python -m unittest -v test_projects.py`.

Rebuild each stage from its brief before you study the solution. The automated tests check selected contracts. Passing them is evidence of practice. It does not certify the code or prove that every failure mode is handled.

Intermediate input is a JSON array of objects with topic and minutes. Run `python intermediate_project.py sessions.json`. It only reads input.

Advanced input is JSONL, with one object per line holding id, topic and minutes. For example:

```json
{"id":"a","topic":"Python","minutes":25}
{"id":"b","topic":"Reading","minutes":10}
```

Run `python advanced_project.py input.jsonl report.json --workers 2`. It replaces report.json only after the whole input passes validation. Use a folder you can throw away. The input must not be the output file.

The limits are:

- 256 KiB of input
- 1000 records
- 2048 bytes per JSONL record
- IDs up to 64 characters
- trimmed topics up to 80 characters
- integer minutes from 0 to 1440
- 1 to 8 workers

JSONL records end with LF or CRLF, and one final line ending is allowed. Unicode separators inside JSON strings stay as data. Empty input is an empty batch, and blank record lines are errors. Duplicate IDs and duplicate JSON object keys are rejected. Saved reports use UTF-8 without unneeded ASCII escaping, and they can be up to 1 MiB. Before replacing earlier output, the writer checks the exact serialised bytes against the reader's limit. An oversized report fails and leaves that output unchanged.

The advanced reference assumes one writer and a trusted local directory. It is not a sandbox, an authenticated service or a database. Replacing a file in the same directory means readers see a whole file. It does not guarantee survival after a power loss, and it does not prevent lost updates between writers at the same time. Threads are shown to demonstrate composition. Benchmark them before you use them for CPU-bound validation.

As a packaging extension, split the intermediate tool into a package with __init__.py, domain.py and __main__.py. Then add pyproject.toml with metadata and a build backend of your choice, following the official PyPA guide. Test the installed artifact separately. These downloads run as scripts. They are not a built or published distribution.


## Focused optional extension (2026-09-27)

From this practice directory, run `python -m unittest test_async_failure_lab.py`. Read the matching lesson for the evidence limits and the scope of the extension.

Run `python -m unittest -v test_installed_package.py` for the complete generated wheel exercise. This local build and install test passed on 2026-09-27 with Python 3.14, build 1.4.0 and setuptools 82.0.1. If the pinned tooling is missing, it reports a skip.

## Short bridges before the staged projects

Run `python main.py` to see a real import across two files. Then run `python -m unittest -v test_io_failure_bridge.py`. Predict the report state for valid, invalid and missing input before you read the tests. The I/O exercise uses a directory you can throw away. It shows that failed input cannot replace an earlier report. It does not prove survival after a power loss or safety with several writers.
