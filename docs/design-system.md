# Design system

The notebook is set as one paperback series. Each course is a numbered volume in the colour of its subject, and the home page shows the whole library as a shelf of spines. Pages are white with black ink, and Cabin, a humanist sans, sets the frame and the headings.

Every colour, type size, type family, space, radius and shadow is a custom property in [`assets/css/tokens.css`](../assets/css/tokens.css). No other stylesheet holds a raw colour, a pixel or rem font size or a font name. `node tests/design-tokens.cjs` (part of `node verify.cjs`) fails if one appears.

## Colour roles

Each role has a light value on `:root` and a dark value on `html[data-theme=dark]`. Use the role, not a lookalike, so both themes stay right.

| Role | Use for |
| --- | --- |
| `--page`, `--surface`, `--sunken`, `--raised` | Page background, cards and panels, wells and hover fills, quiet raised blocks |
| `--text`, `--muted` | Body text, secondary text |
| `--line`, `--control` | Dividers and card borders, form control borders |
| `--brand`, `--brand-hover`, `--on-brand` | Primary buttons and pressed controls, and their text |
| `--highlight`, `--on-highlight` | The yellow accent and text placed on it |
| `--feature-bg`, `--on-feature` | Large colour panels such as the resume card, lab results, worked examples and the selected sidebar item |
| `--logo-bg`, `--logo-text` | The logo mark, the same in both themes |
| `--link`, `--focus`, `--focus-ring` | Links and the keyboard focus ring |
| `--code-bg`, `--code-header`, `--syntax-*` | Code panels and highlighting |
| `--{green,blue,amber,red,purple}-{bg,line,text}` | Tinted states and diagram families: a fill, a border and a readable text shade |
| `--success`, `--warning`, `--danger` (and `-bg`) | Aliases of green, amber and red for status |

Brand fills are for controls. A panel larger than a button uses the feature tokens, because the brand is plain ink in both themes.

## Subject colours

Each area of the library has a flat cover colour, `--series-<area>`, and the ink that sits on it, `--on-series-<area>`. The areas are `programming`, `engineering`, `infrastructure`, `data`, `design`, `personal` and `finance`. An element with `data-series="<area>"` sets `--s` and `--on-s` for its children ([`assets/css/series.css`](../assets/css/series.css)). Covers use three bands: colour, a white title band and colour again. `librarySeries()` and `libraryVolumes()` in `library-map.js` give each course its area and volume number.

## Type

Headings use `--font-heading` (Cabin, self-hosted in `assets/fonts` under the SIL Open Font License). Lesson prose uses `--font-reading` (Literata, a book face, also self-hosted under the SIL Open Font License) at a line height of 1.65 and a 60ch measure. Interface text, quizzes and controls use `--font-text`, and code uses `--font-code`. Sizes come from eight steps: `--size-meta` (13px), `small` (15), `body` (17), `label` (18), `sub` (22), `section` (28), `title` (36) and `display` (48). The four largest steps shrink below 700px.

## Space and shape

Spacing uses `--space-1` to `--space-9` (4px to 96px). Corners are square: `--radius-control` and `--radius-card` are both 0, and series.css squares the older components that still hard-code a radius. Circles such as step numbers and status dots stay round. Elevation uses `--shadow`, which is flat in dark mode.

## Page frame

`index.html`, `course.html` and `offline.html` share one header: the logo, a short note, the Search, Progress and Offline links, and the theme switch. They also share one footer. Their styles are at the end of `assets/css/styles.css`, and `assets/css/series.css` sets the series masthead and footer rules over them. Every page loads `tokens.css` before any other stylesheet.
