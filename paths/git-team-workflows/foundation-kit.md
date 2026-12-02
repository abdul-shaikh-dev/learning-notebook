# Three-state snapshot investigation

Run the foundation fixture and explain precisely which note version is in the working tree, index and commit.

## Run from the extracted folder

```
python -B sandbox.py --stage foundation --workspace-parent .
```

Expected: the JSON reports staged_snapshot two and ignored_untracked true. A new child repository it owns is kept for you to inspect, and the JSON gives its absolute path.

## Try it yourself

1. Run the complete foundation fixture in the new directory it creates and keeps.
2. Predict both diffs when the commit contains one, the staged file contains two and the working file contains three.
3. Verify committed contents independently with git show.
4. Use check-ignore and ls-files to confirm that the practice config file is ignored and untracked.

## Reference approach

Use `python -B sandbox.py --stage foundation --workspace-parent .`. The fixture commits one, stages two, edits three and commits the index. At the staged commit, HEAD holds two and the working file holds three. evidence.json keeps both diffs. The finished repository has put the working file back to two, and it keeps all the commits so you can run git show yourself. It then restores the generated file, adds an ignore rule, and checks that the made-up local.env stays untracked. Record git_version and the assertions you saw. Do not claim that tests, builds or remote policies were run.

## Check your result

- The two diff baselines and committed snapshot are correct.
- No existing repository or global config is changed.
- Ignore evidence uses check-ignore and ls-files.
- The report keeps mechanical checks apart from release verification.
