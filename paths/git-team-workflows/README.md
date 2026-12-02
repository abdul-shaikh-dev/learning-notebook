# Git and team workflows: offline practice

You need Python 3.14 or later and Git 2.28 or later on PATH. It was tested locally with Python 3.14 and Git 2.55.0.windows.5, and CI also runs Python 3.15 on Linux. Extract all the files into one folder and run the commands there.

```
python -B sandbox.py --stage all --workspace-parent .
python -B -m unittest -v test_sandbox.py
```

The learner commands create a new `ln-git-owned-*` child under the existing `--workspace-parent` directory. The JSON reports the absolute paths of the workspace and the repositories. `evidence.json` in that child keeps every Git command and its output, the snapshot diffs, the candidate and base identifiers, and the ref graphs. Inspect these repositories after the command returns.

The generator and verifier work only inside new directories they own. They keep out the global and system Git configuration and hooks, pass a made-up identity with each command, and contact no network remote. The clone and fetch use the fixture's own local source repository, and no push is implemented. Reset, restore, merge and rebase act only on generated, made-up work.

Leave out `--workspace-parent` to run the automated temporary verifier. It removes its own temporary directory when it exits, even after an assertion failure. Learner children that are kept are never deleted automatically, even on failure, and no existing checkout is cleaned. Files elsewhere, your user and global config, commits in the course repository and hosting accounts are left alone.

Read foundation-kit.md, intermediate-kit.md and advanced-kit.md in that order. The returned JSON records the assertions that ran and the installed Git version. Each run creates new repositories, so commit identifiers need not match another run, because the metadata can differ. You need no credentials. The command snippets in the lessons are examples for a throwaway repository you own. They are not instructions to throw away your own work. Do not copy the fixture's destructive operations into an existing project.

For local review practice with two roles, run `python -B review_roleplay.py --workspace-parent .`. It creates a new child it owns, with an author repository, a local reviewer clone, blocking feedback, a revised candidate commit and a second inspection by the reviewer. Compare the base, the first candidate and the revised candidate in `review-evidence.json`. Branch protection and hosted approval are not run.

The local tests establish how staging, conflicts, fetch, recovery and history behave. Hosted PR permissions, review enforcement, trust in signed tags, release artifacts and production deployment each need separate, authorised evidence. Keep those claims labelled as not run. `release-review.md` is a blank record you can reuse. It is not a published release.

To inspect for yourself, put the repository path from the JSON into these commands:

- `git -C "<repository>" show HEAD:notes.txt` (foundation)
- `git -C "<repository>" show <merge_commit>` (intermediate)
- `git -C "<repository>" show v0.1-training` (advanced)

Use `git -C "<repository>" log --all --graph --decorate --oneline` for refs. The fixture has already finished its transitions, so evidence.json records the intermediate fetch and conflict states, and the foundation diffs captured before the restore. Compare the recorded candidate with the base using `git -C "<repository>" diff <base_commit> <candidate_commit>`. Each run creates a separate child. After you save your evidence, remove only the child it reported, by hand. The program has no cleanup command, and it never takes over or deletes an existing directory.
