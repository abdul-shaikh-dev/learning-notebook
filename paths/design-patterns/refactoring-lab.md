# Regression-led refactoring lab

Start with `legacy_export.py`, and copy it to `candidate_export.py` in the same folder. In PowerShell, set `$env:EXPORT_UNDER_TEST = "candidate_export"`, then run `python -m unittest -v test_refactoring.py` after each edit. In a POSIX shell, use `EXPORT_UNDER_TEST=candidate_export python -m unittest -v test_refactoring.py`. Clear the variable afterwards to compare the supplied starter and end point.

When the variable is set, the suite imports your candidate, so passing tests apply to your edits. The starter puts title validation, choosing the format, formatting, writing and measuring success into one function on purpose. Run `python -m unittest -v test_refactoring.py` before you change it. The tests pin down the output, the order, that the input stays unchanged, validation errors, failed writes and that only successes are measured. They do not check the private call structure.

1. Copy the starter into a scratch module. Extract title validation without changing when the writer runs, and run the same tests. Writing before every title is validated is a regression.
2. Extract the line and JSON formatting, then choose the formatter at the entry point. Run the tests again. `refactored_export.py` is a compact end point that uses the existing workshop contracts. It does not replace doing each step yourself.
3. Move delivery and measuring success into one function. Keep the rule that a writer failure passes up and does not record a success. Run the tests again.
4. Add a third format in your scratch copy, with one test for its output and one test for a malformed title. Write a short decision note. Choosing the format is the variation point. Injecting every operation would add ceremony without any need you have seen.

Compare the starter and the end point by the behaviour you can observe, not by line count. The fake writer shows the local call order and when failures happen. It says nothing about durable files or databases. A new requirement to retry writes would need an explicit contract for idempotency and failure. A blind retry decorator is not enough.
