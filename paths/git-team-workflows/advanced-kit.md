# Local recovery and release practice

Locate a regression, preserve recovered work, integrate a selected patch and identify a release candidate.

## Run from the extracted folder

```
python -B sandbox.py --stage advanced --workspace-parent .
```

Expected: the JSON identifies the first bad commit and the recovered commit, the safe reverted content, the changed identity after the rebase and the annotated tag.

```
python -B -m unittest -v test_sandbox.py
```

Expected: seven test methods pass, including the local review revision, the escape from the repository root and the rejected push.

## Try it yourself

1. Run the advanced fixture and verify the first bad commit with its predicate.
2. Compare a targeted revert with the private recovery through reset and the reflog.
3. Explain the cherry-picked change and rebased topic's changed identity.
4. Verify the annotated tag object.
5. Explain which commit you would release and which checks support that choice. Use release-review.md for an optional longer note.
6. Run `python -B review_roleplay.py --workspace-parent .`. Inspect the reviewer's feedback, the revised candidate and the second review. Then explain what changed between the reviews.

## Reference approach

Use `python -B sandbox.py --stage advanced --workspace-parent .`. It bisects a history with safe and buggy commits, and reverts the bug while keeping unrelated contents. It recovers a private committed experiment from the reflog and cherry-picks it onto main. It rebases a private topic and creates an annotated training tag. Attach the JSON results and a release-review.md. It should cover the candidate, the checks and the integration decisions, with a separate section for the artifact, remote and deployment steps that were not run.

## Check your result

- The bisect result identifies the known, made-up defect.
- Recovery branches retain the intended committed work.
- History operations are justified by ownership and purpose.
- Release records do not equate a tag with trusted deployment evidence.
