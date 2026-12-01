# Learning Notebook

A personal, customizable notebook for learning software, AI, financial concepts and everyday skills. Follow a learning path, study a worked example, or return to a diagram and practice task whenever you have time.

**[Open the notebook](https://abdul-shaikh-dev.github.io/learning-notebook/)** · **[Browse the source](paths/)**

The notebook currently contains **34 learning paths and 857 lessons and challenges**. It is a static site with no account requirement, available on desktop and mobile through GitHub Pages.

## Choose a learning path

| Area | Courses |
| --- | --- |
| Programming | [C# & .NET](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/dotnet) · [Data Structures & Algorithms](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/data-structures-algorithms) · [Design Patterns](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/design-patterns) · [JavaScript, TypeScript and React](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/react) · [Python](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/python) · [Python Problem Solving](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/python-problem-solving) |
| Software engineering | [Application Security](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/application-security) · [Full-Stack Project Journey](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/full-stack-journey) · [Git & Team Workflows](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/git-team-workflows) · [Messaging & Event-Driven Systems](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/messaging-events) · [Observability & Performance](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/observability-performance) · [Requirements & software maintenance](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/requirements-maintenance) · [System Design](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/system-design) · [Testing & Debugging](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/testing-debugging) |
| Infrastructure & operations | [Cloud & Infrastructure as Code](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/cloud-infrastructure) · [Delivery & Operations](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/delivery-operations) · [Kubernetes](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/kubernetes) · [Linux & Operating Systems](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/linux-operating-systems) · [Networking & the Web](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/networking-web) |
| Data & AI | [Agent Harnesses](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/agent-harnesses) · [AI Agents](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/ai-agents) · [Data analysis with Python](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/data-analysis-python) · [Data Engineering](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/data-engineering) · [Machine learning foundations](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/machine-learning-foundations) · [Practical maths & statistics](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/practical-maths-statistics) · [SQL Server & T-SQL](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/sql-server) |
| Design & accessibility | [UI Design & Accessibility](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/ui-accessibility) |
| Personal effectiveness | [Habits & Behaviour Change](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/habits-behaviour-change) · [Learning How to Learn](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/learning-how-to-learn) · [Plan and Review Your Week](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/weekly-planning-journey) · [Self-Awareness & Communication](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/self-awareness-communication) · [Task & Project Management](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/task-project-management) · [Time, Attention & Energy](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/time-attention-energy) |
| Finance | [Financial foundations](https://abdul-shaikh-dev.github.io/learning-notebook/index.html#path/financial-foundations) · [practice studio](https://abdul-shaikh-dev.github.io/learning-notebook/course.html#explore) |

## Study at your own pace

Start at a course overview to see its prerequisites, learning outcomes and stages. Courses cover foundations and intermediate practice, with selected advanced exercises. Financial foundations starts with beginner introductions and foundation explainers, and adds a practice studio with labs, a month-end case, a trade journey and visual stories.

- Read the explanations and worked examples directly. Animations and interactive diagrams are optional.
- Download practice files beside each exercise. The guides explain which local tools you need. Code examples include copy controls and syntax highlighting.
- Use **Read & continue** to mark a lesson as read and open the next one. Opening a lesson does not mark it complete. Quizzes do not block navigation.
- Find a topic through search, the course map, lesson navigation or a printable study pack. The [financial handbook](https://abdul-shaikh-dev.github.io/learning-notebook/handbook.html) is also available as one continuous reference.

### Keyboard shortcuts

On the notebook pages, press `?` to see the shortcuts, or choose **Keyboard shortcuts** in the footer.

| Key | Action |
| --- | --- |
| `/` | Search the notebook |
| `[` | Previous lesson |
| `]` | Next lesson (does not mark the current lesson read) |
| `?` | Show the shortcuts |
| `Esc` | Close the shortcuts list or the lesson Contents menu |

Shortcuts never act while you type in a field, or when Ctrl, Alt or Cmd is held.

On the search page, press `↓` in the search box to move into the results, `↑` and `↓` to move between them, and `Esc` to return to the box. Before you type, the page offers your recent searches (kept only in this browser), the course you were reading and some suggested topics.

The search index (`content/search.js`) lists each word once with the entries that contain it, plus a short summary per entry, instead of every entry's full text. `tests/notebook-search.cjs` checks that a fixed list of queries finds exactly the same lessons as a scan of the full text, and that the index stays at or under 350 KB compressed.

The personal effectiveness paths include a [browser practice studio](https://abdul-shaikh-dev.github.io/learning-notebook/paths/time-attention-energy/practice/lab.html) for planning and reflection. Studio entries stay in memory unless you explicitly export them; a chosen review date does not schedule a notification.

The Python Problem Solving path contains 37 original challenges with optional hints and worked reasoning. Download its ZIP, edit `solutions.py`, and run each challenge locally with `check.py`. Tests do not require an account or packages; passing them is separate from reading progress.

The maths, data analysis and machine learning paths build from hand-calculated examples to local Python labs. Data analysis and machine learning use CPU-based scientific Python packages; installation instructions are included in their practice kits. Requirements & software maintenance follows one existing command through investigation, a compatible repair and file-export failure checks. Each new path includes three stage projects.

## Offline access and progress

On the hosted site, open **Offline & install** to install the notebook where your browser supports it, or save individual courses for offline reading. Saved courses include their lesson assets and practice files. External sources, live APIs and workshop dependencies still need their own connection or installation. Browser storage can be evicted, so check your downloads before travelling. See [offline behavior and validation](docs/pwa.md).

Reading progress is stored in the current browser for the current site address. There is no account or automatic synchronization between your phone, PC and local file copy. **Progress & backups** opens with a dashboard of each started course (lessons read, projects self-checked, challenges solved and the next step) and your checkpoint review (due, missed, scheduled and retired), all worked out from this browser's storage. Below it, export and restore a JSON backup when moving devices or browsers. Keep personal exports outside this public repository.

## Run locally

For reading, open `index.html` directly, or serve the repository from its root:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Reading does not require a frontend build or package installation. Direct file URLs do not support service workers; to test offline installation, build and serve `_site/` instead:

```sh
node scripts/build-pages.cjs
python -m http.server 8877 --bind 127.0.0.1 --directory _site
```

## Customize or add a subject

Author course content in `paths/<id>/`; generated catalogs and bundles are rebuilt from those files. [docs/adding-learning-paths.md](docs/adding-learning-paths.md) is the checklist for a new lesson: every file a lesson can use and the test that checks it. To create a new planned path:

```sh
node scripts/new-path.cjs my-topic "My topic"
```

Follow the [authoring guide](docs/adding-learning-paths.md) to add lessons, prerequisites, examples, diagrams and practice resources, then make the path ready when its content is complete.

| Location | Purpose |
| --- | --- |
| `index.html`, `assets/` | Shared library, reader, navigation and visual components |
| `paths/<id>/path.json` | Canonical course metadata, lessons and public-file inventory |
| `paths/<id>/resources.json`, `paths/<id>/practice/` | Course task kits, commands and downloadable workshop files |
| `paths/<id>/diagrams.json`, `paths/<id>/visuals.json`, `paths/<id>/glossary.json` | Authored diagrams, concept explorers and glossaries, where present |
| `paths/financial-foundations/content/`, `paths/financial-foundations/runtime/` | Financial course content (the source of its generated lessons) and its practice studio |
| `course.html`, `handbook.html` | Financial practice studio and complete printable study pack |
| `practice/personal-effectiveness-studio/` | Shared browser planning and reflection studio |
| `content/` | Generated catalog, lazy course payloads and local search index |
| `scripts/`, `tests/` | Generation, verification and deployment tooling |
| `docs/` | Authoring notes, technical guides and dated review records |

## Verify changes

After editing course content or resources, regenerate the practice bundles and catalog, then verify the results:

```sh
python scripts/build-bundles.py
node scripts/sync-catalog.cjs
python scripts/build-bundles.py --check
python tests/resource-bundles.py
node verify.cjs
node scripts/build-pages.cjs
```

JavaScript in `assets/js` and `scripts/*.cjs` is formatted with Prettier (`.prettierrc.json`, width 120); CI fails on unformatted code. Format before committing with `npx prettier@3.6.2 --write "assets/js/*.js" "scripts/*.cjs"`. `assets/js/notebook-theme.js` is excluded because the personal studio labs carry a byte-for-byte copy.

Checkpoint answers that can be computed, such as query results, command output or calculations, are checked by one `tests/<course>_checkpoint_facts.py` script per course, against the course's practice files.

To run every check, the same list CI uses ([`tests/checks.json`](tests/checks.json), plus every facts script, found automatically):

```sh
node scripts/check-all.cjs
```

`--fast` skips the slow checks (browser Python, the Chrome UI audit, the workshop suites, React, .NET and SQL Server); `--group build,python` runs chosen CI jobs; `--match network` runs only checks whose name or command contains the text; `--list` prints the commands. Checks whose tools are missing (`dotnet`, `npm`, `pwsh`) are skipped locally and fail in CI. Interpreters and the SQL Server connection come from `--python`, `--science-python` and `--sql` (or `NOTEBOOK_PYTHON`, `NOTEBOOK_SCIENCE_PYTHON`, `NOTEBOOK_SQL_ARGS`), for example `node scripts/check-all.cjs --group sql-server --sql "--server .\SQLEXPRESS"`. To add a check, add it to `tests/checks.json`; each CI job runs `node scripts/check-all.cjs --group <job>`.

After changing page styles or markup, run `node tests/ui-audit.cjs`. It opens every page type in headless Chrome, in light and dark mode at desktop and phone widths, and fails on text below WCAG contrast, targets below 24px (with the WCAG spacing and in-text exceptions), and keyboard focus without a visible ring. Set `CHROME_PATH` if Chrome is not in its usual place.

Colours, type and spacing come from the tokens described in [docs/design-system.md](docs/design-system.md); `node verify.cjs` rejects hard-coded values in other stylesheets.

If editing problem-solving challenges, first run `python scripts/sync-problem-solving.py` to rebuild the lessons, starters, references and test cases from `paths/python-problem-solving/challenges.json`. Extract practice downloads into a separate learner folder before editing attempts. If editing the shared personal studio, first run `node scripts/sync-personal-studio.cjs`. If editing the finance practice studio (`paths/financial-foundations/practice.json`) or its canonical CSV or answer key, run `node scripts/sync-catalog.cjs`, and `node scripts/sync-finance.cjs` after changing the CSV or answer key. Commit the source and its regenerated outputs together.

Executable workshop checks are separate from site/content checks:

```sh
python scripts/verify-python.py
npm ci --prefix validation/react --ignore-scripts
npm test --prefix validation/react
python scripts/verify-dotnet.py
python scripts/verify-fullstack.py
```

External links are checked every Monday by `.github/workflows/link-check.yml`, or on demand with `gh workflow run link-check.yml`. It checks every course source and lesson reference with `node scripts/check-links.cjs`, one request at a time per host, retrying rate limits and server errors. The report goes to the job summary, and to a comment on the open "External link report" issue when a link is broken or redirected, or a reference is due for review. A redirect that only adds a trailing slash or query settings to the same page, such as `?hl=vi` or `?view=sql-server-ver17`, counts as OK. It never blocks a deploy. Sites that refuse automated requests are listed with a reason in `scripts/link-allowlist.json`; those links are skipped, after the first redirect hop where there is one, and should be checked by hand. The report also lists lesson references whose `reviewed` date is more than `reviewedMaxAgeMonths` months old (12, set in the same file), grouped by course with the lessons that cite them, and says when there are none. Age never fails the check: re-read the source, update the lesson if needed, then update the date. Run it locally with `node scripts/check-links.cjs --out link-report.md`.

Use the tool versions and setup instructions in the relevant workshop guide. SQL Server execution is opt-in for the full-stack runner through `--sql-server`; live AI providers and real authentication exercises also require separate setup. A passing content check alone does not mean those integrations have been executed.

## Publish to GitHub Pages

The existing public repository hosts the notebook at **https://abdul-shaikh-dev.github.io/learning-notebook/**. Each push to `main`, including a merged pull request, runs the validation and build checks and publishes the site once they all pass. Pull requests run the checks without publishing. To republish `main` without a new commit, for example after a failed deployment:

```sh
gh workflow run pages.yml -f publish=true --ref main
```

The build publishes an allowlisted `_site/` directory containing the ready courses and their assets. Tests, internal documentation and verification snapshots are excluded from the site, but remain visible in the public source repository. Preview under a `/learning-notebook/` path when checking GitHub Pages URL compatibility.

## Scope

This is a personal learning resource, with sources, worked examples and practice to support understanding. Course stages describe the material's depth; completing them is not certification or proof of production experience. Financial examples use synthetic data, and deployment, security, live integrations and operation under load need experience beyond the notebook exercises.

## Browser Python practice

Python Problem Solving now includes an in-browser editor with Run tests, Stop, saved drafts and separate practice status. Downloadable terminal exercises remain available. Saving the course offline includes its approximately 12 MB Python runtime. Progress backups include challenge code and status. See [browser Python implementation and verification](docs/browser-python.md) and the [selected learning journey review](docs/archive/journey-review-2026-10-02.md).

Python, Design Patterns, Data Structures & Algorithms and Practical Maths & Statistics set `runExamples` in `path.json`: each Python lesson example gets Run and Edit, using the same runtime, which those courses also save offline. An example that imports a practice module names it in `exampleFiles`, and the module is loaded beside the code. `exampleFormat: "text"` marks an example that is not runnable Python, such as a text diagram. `exampleRunLocally` keeps a Python example static and shows its reason below it: the Python course's two `ThreadPoolExecutor` examples, because the browser's Python cannot start threads. `tests/browser-python.cjs` runs every enabled example and requires it to print a result or check one with `assert`; an `# Expected output:` block at the end must match what it prints. It also confirms each local-only example really fails in the browser.
