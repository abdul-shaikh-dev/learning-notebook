# Testing & Debugging practice

Python 3.14+, standard library only. Keep all files together.

```text
python testing_foundation.py
python testing_integration.py
python testing_concurrency.py
python -m unittest -v test_testing_labs.py
```

Reference outputs

- testing_foundation.py: `5`
- testing_integration.py: `7`
- testing_concurrency.py: `stale edit rejected (1, 8)`

## Limits and safe use

The parser, file and thread references are local and give the same result every run, except for which allowed thread wins. Temporary directories isolate file tests, and barriers set up the race conditions. Replacement has a single writer in a trusted directory. It is not a transaction that survives power loss or spans processes. Generated property cases are a finite seeded suite, not Hypothesis or exhaustive fuzzing. The original three-stage suite does not cover browser or end-to-end deployment, or distributed recovery. The extra guided diagnosis kit separately exercises local async cleanup and a bounded benchmark. Coverage tooling is optional.

The references implement all three stage baselines. Read project-workbook.md for requirements, rubrics and reference reasoning. Rebuild the small stages yourself, then compare outputs. Keep new exercises separate from supplied verification evidence.

Primary source sections were reviewed on 2026-09-27. Local test results follow. They do not show how anything not run here behaves on the internet or in deployment.

Checked locally on 2026-09-27 with Python 3.14, and 10 regression tests passed. Reference script commands also executed successfully.

## Guided diagnosis extension

Open diagnosis-workbook.md for a real pdb session, event-ordered cancellation cleanup, optional branch coverage, and a measured scan/index comparison. Run `python -m unittest -v test_diagnosis_lab.py test_branch_lab.py`. These are separate from the original historical ten-test verification record.
