# Two-developer integration review

Resolve a made-up conflict and update a local reviewer clone without contacting a server.

## Run from the extracted folder

```
python -B sandbox.py --stage intermediate --workspace-parent .
```

Expected: the JSON reports conflict_resolved and fetch_preserved_local_head as true. There is no network access and no push.

## Try it yourself

1. Run the intermediate fixture's deliberate conflict, abort and resolution.
2. Explain base, ours and theirs, and keep both of the fixture's intents.
3. Verify a two-parent merge.
4. Observe fetch updating origin/main while HEAD stays unchanged, then integrate with --ff-only.
5. Explain whether the merged result preserves both changes. You can keep a short offline review note if useful.

## Reference approach

Use `python -B sandbox.py --stage intermediate --workspace-parent .`. The first merge conflict is aborted, and the main content is asserted. A repeated merge is resolved to main and feature and committed with two parents. A local clone fetches the new release commit while keeping its own HEAD, then fast-forwards. Write review.md to describe the purpose, the exact candidate and base, and the assertions. Nothing is pushed, no PR is published and no remote protection is applied.

## Check your result

- Actual outputs support the conflict, abort and resolution states.
- The resolved contents preserve both stated intents.
- Fetch and integration are distinguished.
- Review evidence names the candidate and no hosted approval is invented.
