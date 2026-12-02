# GitHub Pages deployment

## What is ready

- `node verify.cjs` checks the teaching calculations and content.
- `node scripts/build-pages.cjs` builds `_site/` using a fixed public-file allowlist.
- The artifact contains the site, lessons and synthetic practice data. It excludes `.git`, workflow configuration, verification snapshots, tests and personal progress exports.
- Relative asset links and hash navigation support `https://abdul-shaikh-dev.github.io/learning-notebook/` and direct lesson links such as `index.html#topic/financial-foundations/<lesson-id>`.
- The site remains usable by opening the root `index.html` locally.

## Enable and publish after approving public site visibility

1. Confirm the GitHub plan supports Pages from this private repository. GitHub Pro (personal account) or an eligible organisation plan is required.
2. In the repository, open Settings, then Pages, then Build and deployment, and set Source to GitHub Actions.
3. Push or merge to main. To publish without a new commit, open Actions, then Verify and publish learning site, then Run workflow on main, and set publish to true.
4. Wait for both build and deploy to succeed. Use the deployment output URL from the run. The expected URL is not live until the deployment succeeds.
5. Open that HTTPS URL on your phone. The PC does not need to stay running.

The repository stays private. The learning site and its delivered HTML/JavaScript are public on ordinary personal-account Pages. Private Pages access control is limited to eligible enterprise organisation sites. Do not publish confidential employer material in this project.

Every push to `main`, including a merged pull request, publishes automatically once every check job passes. If any check fails, nothing is published. Pull requests and other branches run the checks only. To republish `main` without a new commit, for example after a failed deployment, run the workflow with publish enabled. Until 6 November 2026 publishing was manual only, so that an ordinary push could not publish a new version. The owner changed this so that each merge goes live.

## Asset versions

Source pages name scripts and stylesheets without a `?v=` token. `node scripts/build-pages.cjs` adds `?v=` and the first 12 hex characters of each file's SHA-256 to every local script, stylesheet and lesson asset in the built pages, so a browser fetches a file again exactly when its content changes. It refuses a page that still carries a hand-written token. Course chunks and the search index get the same kind of token from `scripts/lazy-catalog.cjs`.

## Local project-path preview

Run `node scripts/build-pages.cjs`, copy the `_site` output into a `learning-notebook` subdirectory of a temporary web root, serve that root and open `/learning-notebook/`. This checks that relative asset URLs work with a path prefix rather than only at `/`.

## Official references

- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site

Prepared 26 September 2026. Actual hosting availability is determined by GitHub account entitlement and repository settings.

## Current publication status

On 26 September 2026, GitHub rejected Pages setup for this private repository with: "Your current plan does not support GitHub Pages for this repository." The site is not live. The repository was renamed to `learning-notebook` and remains private. An eligible plan or a separately approved public site repository is needed.

## Published site

The owner authorized making the existing repository public on 26 September 2026. Pages is now configured for GitHub Actions at https://abdul-shaikh-dev.github.io/learning-notebook/. The earlier private-plan restriction no longer applies. The homepage is the learning-path catalog. Since 6 November 2026 each push to `main` publishes after its checks pass. A workflow run with publish=true republishes `main` by hand.
