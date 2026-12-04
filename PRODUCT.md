# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Self-learners who study software, AI, data, finance and personal effectiveness on their own time. The owner built the notebook for their own study and is its main user today. It is public, and the owner wants other learners to be able to find their way in and use it too.

They study in two ways:

- Long sessions at a desk, reading a lesson and working the practice files beside an editor or terminal.
- Short sessions on a phone, reviewing a lesson, taking a quiz or reading on the go, sometimes offline.

## Product Purpose

A notebook of 34 learning paths and 857 lessons and challenges. Each course has an overview with prerequisites, outcomes and stages, then lessons with worked examples, diagrams, quizzes, checkpoints and downloadable practice kits. Success means a learner understands the idea, can do the exercise on their own machine, and comes back to the next lesson.

## Positioning

A study notebook, not a course platform. It asks for no account and no payment, and it runs without a connection once a course is saved. It explains through worked examples, real numbers and interactive concept explorers. Answers and facts in lessons are checked by scripts in CI against real code, real calculations and cited sources.

## Operating Context

- Pages: `index.html` (the library of paths and each course overview, routed by hash), `course.html` (the lesson reader and the finance practice studio), `handbook.html` (the financial handbook as one continuous page) and `offline.html`.
- Learners find lessons through search (`/`), the course map, previous and next navigation (`[` and `]`) and a printable study pack.
- "Read & continue" marks a lesson read and opens the next one. Opening a lesson does not mark it read. Quizzes do not block navigation.
- Progress stays in the browser on that device. Learners can export and import a backup ZIP.
- Some Python lessons run in the browser through Pyodide. Other practice runs locally with the tools each kit names.

## Capabilities and Constraints

- Static site on GitHub Pages. Plain HTML, CSS and classic same-origin scripts. No framework and no build step for the UI beyond the scripts in `scripts/` that generate content bundles.
- Works fully offline as an installable PWA. Every font, script and style is self-hosted and cached by the service worker. No CDN.
- Light and dark themes are both first-class, switched by `html[data-theme]`.
- Every colour, size, font, space, radius and shadow is a custom property in `assets/css/tokens.css`. `tests/design-tokens.cjs` fails if another stylesheet holds a raw value.
- Course content is authored as JSON and Markdown in `paths/<id>/` and must not be changed by visual work.
- `node scripts/check-all.cjs` runs the full checks, including a Chrome UI audit and accessibility tests.

## Brand Commitments

- Name: Learning Notebook.
- Voice: plain, direct English that follows the unslop writing rules in `tests/prose-style.cjs`. No dashes as connectors, no curly quotes, no arrows in prose, no AI filler words. Sentence-case headings.

## Evidence on Hand

- Real content: 34 courses in `paths/`, with diagrams, concept explorers (`visuals.json`) and Mermaid diagrams.
- No testimonials, learner counts, ratings or endorsements exist. Do not invent any.

## Product Principles

1. Understanding first. Every visual choice serves reading, worked examples and practice.
2. Calm for long sessions, quick for short ones. A desk session can last an hour, and a phone session can last two minutes.
3. Nothing gets in the way. No accounts, no gates, no lost progress, and it works offline.
4. Honest. Facts are checked, and the interface never claims what the content does not show.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard use with the existing shortcuts, a visible focus ring, reduced-motion support and readable contrast in both themes. Animations and interactive diagrams are optional, and the text explains everything on its own.
