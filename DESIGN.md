---
name: Learning Notebook
description: One paperback series of numbered volumes, one flat colour per subject, set in black ink on white pages.
colors:
  ink: "#151515"
  ink-hover: "#3a3a3a"
  page: "#ffffff"
  sunken: "#f0f0ed"
  raised: "#f6f6f3"
  muted: "#575757"
  line: "#d6d6d2"
  control: "#858581"
  highlight: "#f2c230"
  link: "#1d5fa8"
  link-tint: "#e3eef8"
  focus: "#c2185b"
  code-bg: "#f4f4f1"
  code-header: "#e7e7e3"
  series-programming: "#1d5fa8"
  series-engineering: "#e2611c"
  series-infrastructure: "#1f7a4a"
  series-data: "#6a3d8f"
  series-design: "#c2185b"
  series-personal: "#f2c230"
  series-finance: "#4f5964"
  series-other: "#151515"
  page-dark: "#131313"
  surface-dark: "#1b1b1b"
  sunken-dark: "#0d0d0d"
  ink-dark: "#ececea"
  muted-dark: "#a9a9a5"
  line-dark: "#353535"
  link-dark: "#8fbff2"
  focus-dark: "#ff8fbd"
  series-programming-dark: "#2b6cb5"
  series-engineering-dark: "#e0662a"
  series-infrastructure-dark: "#23834f"
  series-data-dark: "#7a4aa1"
  series-design-dark: "#cc2366"
  series-personal-dark: "#f0c43a"
  series-finance-dark: "#5b6672"
  series-other-dark: "#3a3a3a"
typography:
  display:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "48px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  subtitle:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  reading:
    fontFamily: "Literata, Georgia, 'Times New Roman', serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.3
  band:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  spine:
    fontFamily: "Cabin, 'Gill Sans', 'Gill Sans MT', Calibri, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 82"
  code:
    fontFamily: "ui-monospace, 'Cascadia Code', Consolas, monospace"
    fontSize: "15px"
rounded:
  none: "0px"
  mark: "50%"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "11px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
    textColor: "{colors.page}"
  button-quiet:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "44px"
  link-inline:
    backgroundColor: "{colors.link-tint}"
    textColor: "{colors.link}"
    padding: "0 3px"
  back-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "6px 0"
  masthead:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    height: "64px"
  series-mark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.mark}"
    width: "42px"
    height: "28px"
  cover-band:
    backgroundColor: "{colors.series-programming}"
    textColor: "{colors.page}"
    typography: "{typography.band}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
  running-head:
    backgroundColor: "{colors.series-programming}"
    textColor: "{colors.page}"
    typography: "{typography.label}"
    padding: "8px 8px 8px 12px"
  spine:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    typography: "{typography.spine}"
    width: "30px"
    height: "320px"
  map-node-band:
    backgroundColor: "{colors.series-programming}"
    textColor: "{colors.page}"
    typography: "{typography.band}"
    padding: "8px 12px"
  stage-chip:
    backgroundColor: "{colors.series-programming}"
    textColor: "{colors.page}"
    typography: "{typography.band}"
    padding: "0 8px"
  view-switch-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    rounded: "{rounded.none}"
---

# Learning Notebook design system

## Overview

**Creative North Star: "The paperback subject series"**

The notebook is set as one paperback series. Every course is a numbered volume. Its subject gives it one flat cover colour, and the library is the shelf. Pages are white and the ink is near black. The frame is set in Cabin, a humanist sans that narrows for spines. Lesson prose is set in Literata, a book face, so a long session reads like a page.

The system is flat and square. Depth comes from bands of colour, heavy ink rules and hairlines, never from soft shadow or rounded cards. Colour belongs to the subject. A surface earns a subject colour by belonging to a volume, and everything outside a volume stays in ink.

The world rejects the course-platform grid of white rounded cards with progress bars. It also rejects decoration that does not come from book making. Numbers, bands, rules, ribbons and a running head are the whole vocabulary.

**Key Characteristics:**
- White pages, near-black ink and seven flat subject colours plus ink for "other".
- Three-band covers: a colour band, a white title band and a colour band.
- A 3px ink rule under the masthead, above the footer and at the top of every major section.
- Square corners on every control, card, panel and field.
- Volume numbers in tabular figures, carried in a colour band.
- Cabin for the frame and headings, Literata for lesson prose, the system sans for interface text.
- One drawn arrow for every link and button that moves the reader.

## Colors

The palette is ink on paper with one saturated flat colour per subject, and the subject colour is always a field, never a tint.

### Primary
- **Bookbinder ink** (ink). Text, the primary button, pressed toggles, heavy rules and the shelf. It is the brand colour. Its hover is a softened ink (ink-hover).
- **Subject colours** (series-programming, series-engineering, series-infrastructure, series-data, series-design, series-personal, series-finance, series-other). One cover colour per area of the series. Programming is a deep blue. Software engineering is a safety orange. Infrastructure and operations is a forest green. Data and AI is a violet. Design and accessibility is a magenta. Personal effectiveness is a press yellow. Finance is a slate. "Other" falls back to ink. Each colour has a paired ink token in tokens.css (`--on-series-*`). Orange and yellow take near-black ink. The rest take white.

### Secondary
- **Press yellow highlight** (highlight). Text selection, and the call to action on the dark "pick up where you left off" panel. It stays the same in both themes.
- **Link blue** (link). Links in prose and in the frame. Links inside paragraphs and list items sit on a pale blue tint (link-tint) with a 3px pad, so a reader can find them in a dense lesson.

### Tertiary
- **Focus magenta** (focus). The 3px focus ring. It is the one colour that may sit on any surface, because it must always be found.

### Neutral
- **Paper** (page). The page and every surface in light mode.
- **Sunken paper** (sunken) and **raised paper** (raised). Quiet fills for sketches, code toolbars and grouped panels.
- **Pencil grey** (muted). Secondary text, counts and captions.
- **Hairline** (line). 1px dividers, card outlines and field borders at rest.
- **Control grey** (control). Borders of fields and toggles that need 3:1 contrast.
- **Code paper** (code-bg) and **code header** (code-header). The code panel and its toolbar.

Status tones (green, blue, amber, red and purple families in tokens.css) are kept for learning states inside scenes and checks. They are not subject colours and never colour a frame.

### Named rules

**The One Colour Per Volume Rule.** A surface carries a subject colour only when it belongs to a volume. The colour arrives through `data-series` on an ancestor, which sets `--s` and `--on-s`. Never write a subject hex in a component.

**The Flat Field Rule.** A subject colour is always a solid field with its paired ink. Never tint it, fade it or set body text in it.

**The Ink Outside Rule.** Anything that does not belong to one volume, such as the masthead, footer, search, progress and backup pages, stays in ink and paper.

## Typography

Display and frame font is Cabin, self-hosted with width 75% to 100%, falling back to Gill Sans and Calibri. Reading font is Literata, self-hosted, falling back to Georgia. Interface text uses Segoe UI and the system sans. Code uses the system monospace.

**Character.** Cabin gives the series the look of a publisher's frame: plain, humanist and a little warm. Literata gives lessons the evenness of a printed page. The two never swap roles.

### Hierarchy
- **Display** (700, 48px, 1.05, 36px under 700px wide). The home title and course cover titles.
- **Headline** (700, 36px, 1.06, 30px on phones). Lesson and utility page titles. Lesson titles carry their number inline, as in "3. Text and user input".
- **Title** (700, 28px, 1.2). Section heads such as "Where to start" and "Browse courses".
- **Subtitle** (700, 22px, 1.15). Cover titles on the start-here volumes and result groups.
- **Reading** (Literata 400, 17px, 1.65, 60ch measure). Paragraphs, list items, definitions, quotes and captions inside the lesson column.
- **Body** (system sans 400, 17px, 1.65). Interface prose outside lessons, quiz options and controls.
- **Label** (Cabin 600, 15px). Navigation, back links, legends, rail items and button labels.
- **Band** (Cabin 700, 13px, tabular figures, 0.03em to 0.04em tracking). Volume numbers, lesson counts and the text inside cover bands. It is never uppercase.
- **Spine** (Cabin 600, 15px, width 82%, set vertically). Course titles on the shelf.

### Named rules

**The Two Voices Rule.** Cabin speaks for the series and Literata speaks for the lesson. Code, quizzes, controls and the running head never take Literata.

**The Tabular Number Rule.** Volume numbers, lesson counts and stage numbers use tabular figures, so a row of spines lines up like a printed series list.

**The Sentence Case Rule.** Headings, bands and labels are sentence case with no added tracking beyond the band role. Uppercase tracked labels are not part of the series.

## Layout

The library page is one column, 1180px at most, with the shelf as the first object below the title and counts. The shelf is one row of all 34 spines, grouped by subject and sized by lesson count. Spines are 320px tall with staggered heights of 89%, 93% and 97% so the row reads as real books. A 10px ink shelf sits under them, and a colour key follows. Under 900px wide the shelf keeps its 960px width and scrolls sideways inside its own track, and spines drop to 250px.

The start-here volumes sit below the shelf as four full covers in a row, two under 950px and one on phones.

The home map lays each route out as a branching diagram of small covers joined by ink arrows. Every node carries its volume number in a colour band on top. On phones the map becomes a single list of the same small covers, and the band stays on top of each node.

The lesson reader uses a left rail ("Jump to a section") and a calm centre column. The running head spans the column top. Lesson paragraphs hold a 60ch measure.

The finance course shell and the files page use the shared page frame. The finance shell adds a left sidebar closed by a 3px ink rule on its inline end.

Spacing follows a 4px base scale from 4px to 96px (spacing 1 to 9). Section gaps use 48px to 64px. Inside covers and bands, 12px to 32px is the working range. Every touch target is at least 44px tall.

## Elevation & Depth

The series is flat. Depth comes from bands, rules and outlines. Covers, spines and map nodes draw their edge with a 1px inset outline, either in the hairline colour or in the subject colour mixed 70% with ink. Series surfaces set box-shadow to none. In dark mode the shadow token itself is none.

Motion carries the only lift. A spine rises 14px on hover and focus, and a start-here cover rises 6px. Both use 180ms with a quick ease out (`cubic-bezier(0.16, 1, 0.3, 1)`). Under reduced motion neither moves.

### Named rules

**The Ink Rule Rule.** Major sections open on a 3px ink rule. The masthead closes on one and the footer opens on one. Minor divisions use a 1px hairline.

**The Lift Not Shadow Rule.** A volume answers hover by moving, never by casting a shadow.

## Shapes

Every corner is square (0px). This covers buttons, fields, selects, toggles, cards, covers, panels, code panels, details and badges. The one round form is the series mark in the masthead, a 42px by 28px ink oval holding "L".

The cover is the recurring silhouette. It is three bands: a colour band, a white title band and a colour band. Spines draw it with hard colour stops at 15% and 85%. Course list covers draw it at 26% and 74%. The colour key draws it at 30% and 70%. These hard stops are the only use of gradients.

Started volumes wear a ribbon. It is a 7px by 42px ink bookmark with a notched end that hangs over the top of the spine.

Scene illustrations inside lessons keep their own drawn shapes and may keep small radii. Their outer panels are square.

## Components

### Buttons
- **Shape.** square (0px), at least 44px tall.
- **Primary.** ink fill, paper text, Cabin 700, 11px by 20px. Hover softens the ink. Used for "Try again", "Next step" and the course start action.
- **Quiet.** paper fill, ink text, 1px hairline or control border. Hover turns the border to ink. Used for "Previous", "Restart", "Reset example", downloads and tab rows.
- **Pressed toggle.** the List and Map switch and studio activity tabs fill the pressed option with ink and paper text. The group is outlined in 1px ink.
- **Focus.** a 3px magenta ring with a 3px offset.

### Links and back links
- **Prose links** sit on a pale blue tint with a 3px pad and no underline. Hover swaps the tint for sunken paper.
- **Frame links** in the masthead are Cabin 600 ink with no fill. Hover draws a 2px underline.
- **Back links** are Cabin 700 in ink on their own line with a 6px block pad. They lead with the drawn arrow flipped to point back.

### The drawn arrow
One drawn arrow marks every link or button that moves the reader. It is a masked square-capped stroke at 0.85em in the current text colour, set after the label with a 0.35em gap. A back link flips it horizontally and sits it before the label. A download turns it to point down. Arrows are never typed as characters in labels.

### Masthead and footer
The masthead holds the series mark, the name "Learning Notebook" with "Notebook" in the light weight, an italic Cabin tagline, the tools ("Search notebook", "Progress and backups", "Offline and install") and the theme toggle. It is at least 64px tall and closes on a 3px ink rule. The footer opens on the same rule and is set in Cabin at meta size.

### Shelf and spines (signature)
Each spine is a link in its subject colour bands with the volume number in the top band, the lesson count in the bottom band and the title set vertically in the white band between. Spines are at least 30px wide and flex by lesson count. A colour key in Cabin 600 names each subject below the shelf.

### Covers
Start-here volumes are full covers at least 300px tall. The top band reads "Learning Notebook" and the volume number. The title and a short line sit in the white band. The bottom band names the next step. A course overview is the same cover at page scale. Its top band carries the series and volume, and its bottom band holds the itinerary and progress in the subject ink.

### Home map nodes
Each node is a small cover with a 1px hairline outline that turns ink on hover. The top band holds "Volume N" in band type. The title follows in Cabin 700 at 18px, then the lesson count. Routes between nodes are drawn in ink with ink arrowheads. Optional routes are dotted.

### Running head
Inside a lesson the series owns the frame. A band in the subject colour runs across the top of the column with the course name and "Lesson N of M" in Cabin 600 and the "Contents" menu outlined in the subject ink. A reading progress bar fills in the subject colour. The current item in the rail is marked by a 2px underline in the subject colour.

### Lesson figures
The scene explorer, concept diagram and coding exercise sit in square panels with a hairline border and a 3px top rule in the subject colour. Their controls follow the button rules. Scene cards inside use a full 1px border, and a tone such as active, success or warning colours all four sides at 2px, never one side.

### Trace steps
The trace overview is a row of numbered steps in Cabin. Each number sits inside its own item. The current step is marked by a 3px underline in the subject colour.

### Stage and step numbers
Numbers ride inside their heading as a small chip in the subject colour with band type. On course contents pages each stage opens on a 3px ink rule with the chip, and lessons sit on hairlines below.

### Files page
The course files page opens with a back link and the title "Course · Files and practice". Kit links are quiet buttons. Each file row sits on a hairline with the file name in Cabin 700, a role tag in a 1px hairline box in muted Cabin, a one-line description and a quiet "Download" button with the turned arrow.

### Finance course shell
The finance course uses the frame with a left sidebar closed by a 3px ink rule. Its course mark is a square in the finance slate. Exercise tabs are quiet buttons with the active one in ink. Result panels use the feature blue field with paper text.

### Practice studio
The personal effectiveness studio is a self-contained page that carries the series in its own sheet. Its hero opens on a 10px band in the series yellow. Panels open on 3px ink rules. Activity tabs follow the pressed toggle rule. The capacity sketch fills tasks in ink and the buffer in the series yellow.

### Load error
When content cannot load, the page shows a headline, one plain paragraph, one primary "Try again" button and a back link to all learning paths. Nothing else competes with the retry.

### Inputs and fields
Fields are square with a 1px control border, paper fill and 44px height. Labels sit above in Cabin or the interface sans at 600. Focus uses the magenta ring.

### Dark mode
Dark mode swaps paper for a near-black page (page-dark) and slightly lighter surfaces (surface-dark), and ink for a warm off-white (ink-dark). The rules stay in ink, which now reads light. Subject colours keep their hue and lift slightly in lightness so bands hold against the dark page. The shelf becomes pure black. Links turn pale blue, the focus ring turns pale pink, and shadows are none. The press yellow highlight is the same in both themes. Print always uses the light values.

## Do's and Don'ts

### Do
- **Do** set a subject colour through `data-series` and read it as `--s` and `--on-s`.
- **Do** keep every corner square, except the series mark.
- **Do** open major sections on a 3px ink rule and divide rows with 1px hairlines.
- **Do** carry volume and stage numbers in a colour band or chip, in tabular figures.
- **Do** set lesson prose in Literata at a 60ch measure, and everything else in Cabin or the system sans.
- **Do** use the drawn arrow for every link or button that moves the reader, flipped for back and turned for downloads.
- **Do** keep touch targets at least 44px and the focus ring at 3px in the focus colour.
- **Do** turn motion off under reduced motion.

### Don't
- **Don't** round cards, buttons, fields or panels.
- **Don't** use soft gradients, glows or drop shadows. Hard colour stops that draw cover bands are the only gradients.
- **Don't** tint a subject colour or set running text in it.
- **Don't** put a subject colour on a page that belongs to no single volume.
- **Don't** set a kicker or eyebrow above a heading. A number belongs inside its heading as a chip.
- **Don't** set labels in uppercase with wide tracking.
- **Don't** type arrow characters into labels or prose.
- **Don't** give a tone to one side of a box. Colour all four sides.
