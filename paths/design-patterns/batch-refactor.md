# Refactor a complete export batch

Run `python -m unittest -v test_batch_export.py`. Four test methods apply the same checks to both implementations. They cover success, ownership, validation, stale versions and storage failure.

The workflow accepts rows with exactly `id`, `owner` and `title`. It also takes a trusted actor string, an output kind and the store version you expect. For owner A, use row 1 with the title " One " and row 2 with the title "Café". The lines format puts `One` and `Café` on separate lines. The JSON format returns `["One", "Café"]`. One successful batch increases the version once and appends a count of 2. A later row that belongs to B rejects the whole A batch, and the snapshot does not change.

Copy the legacy version into a new candidate module, and change the test import so it tests your candidate. Extract one responsibility at a time. The separate reference is for comparison. You do not have to start from it. You do not need a written design template.

As an extension, add CSV with the standard csv module. Test a title that contains a comma, a quote and a newline by reading it back with csv.reader. Keep the rules for ownership and versions unchanged. This extension is not in the reference.

MemoryStore is an in-memory fixture with a single thread. Its failure happens before the commit. It does not simulate a write that commits and then loses its response. It also does not simulate durable storage, authenticated identity or distributed transactions.
