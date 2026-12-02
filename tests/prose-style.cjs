// Checks course text against the unslop writing rules (#187) that a script can catch: em and en dashes used as
// connectors, spaced hyphens used as dashes, curly quotes, arrows in prose and the listed AI vocabulary.
// Sentence length, metaphors and voice need a human edit, so this check only guards what a pattern can find.
//
//   node tests/prose-style.cjs          check the courses in CLEAN
//   node tests/prose-style.cjs --scan   report the count for every course, without failing
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
process.chdir(process.env.LEARNING_REPO || path.resolve(__dirname, '..'));

// Courses already rewritten to the rules. Add each course here in the pull request that cleans it.
const CLEAN = [
  'financial-foundations',
  'react',
  'python',
  'sql-server',
  'dotnet',
  'data-structures-algorithms',
  'networking-web',
  'git-team-workflows',
  'weekly-planning-journey',
  'delivery-operations',
  'design-patterns',
  'agent-harnesses',
  'ai-agents',
  'application-security',
  'cloud-infrastructure',
  'data-analysis-python',
  'data-engineering',
  'full-stack-journey',
  'habits-behaviour-change',
  'kubernetes',
  'learning-how-to-learn',
  'linux-operating-systems',
  'machine-learning-foundations',
  'messaging-events',
  'observability-performance',
  'practical-maths-statistics',
  'python-problem-solving',
  'requirements-maintenance',
  'self-awareness-communication',
  'system-design',
  'task-project-management',
  'testing-debugging',
  'time-attention-energy',
  'ui-accessibility',
];

const FILES = [
  'path.json',
  'glossary.json',
  'checkpoints.json',
  'practice.json',
  'resources.json',
  'visuals.json',
  'diagrams.json',
];
// Keys whose strings are identifiers, links, dates, code or data, not sentences.
const SKIP = new Set(
  'id ids url href src code file files path paths language lang type format exampleFormat solutionFormat stage status icon kind starter test tests command commands query sql pattern regex mermaid svg checked reviewed date publicFiles name accept placeholder value values keys columns row rows cells data input inputs output outputs expectedOutput fields hash'.split(
    ' ',
  ),
);
const RULES = [
  ['em dash', /—/],
  ['en dash used as a dash', /\s–|–\s/],
  ['spaced hyphen used as a dash', /[A-Za-z,)] - [A-Za-z(]/],
  ['curly quote', /[“”‘’]/],
  ['arrow in prose', /[→←⇒]/],
  [
    'AI vocabulary',
    /\b(additionally|crucial|delve[sd]?|delving|enduring|enhanc(?:e|es|ed|ing)|foster(?:s|ed|ing)?|garner(?:s|ed)?|interplay|intricate|pivotal|showcas(?:e|es|ed|ing)|tapestry|testament|vibrant|utili[sz](?:e|es|ed|ing)|in order to|it is important to note|due to the fact that|serves as|stands as)\b/i,
  ],
];

const isProse = (key, parent) =>
  key === 'example'
    ? parent?.exampleFormat === 'prose'
    : key === 'solution'
      ? parent?.solutionFormat === 'prose'
      : !SKIP.has(key) && !/(Id|Ids|Url|Path|Code)$/.test(key);
// A reference or source title quotes a published title, which keeps its own punctuation.
const quotedTitle = (key, parent) => key === 'title' && parent && typeof parent.url === 'string';

function walk(value, key, parent, where, out) {
  if (typeof value === 'string') {
    if (!isProse(key, parent) || quotedTitle(key, parent)) return;
    // Inline code keeps its own operators, such as a - b, as the Markdown check does.
    const text = value.replace(/`[^`]*`/g, ' ');
    for (const [name, re] of RULES) {
      const m = text.match(re);
      if (m)
        out.push(
          `${where} ${key}: ${name}: …${text.slice(Math.max(0, m.index - 30), m.index + 30).replace(/\n/g, ' ')}…`,
        );
    }
  } else if (Array.isArray(value)) value.forEach(v => walk(v, key, parent, where, out));
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) walk(v, k, value, typeof value.id === 'string' ? value.id : where, out);
}

// Practice kit Markdown: check the prose lines and skip fenced code, tables and indented code.
function markdown(file, out) {
  let fenced = false;
  fs.readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .forEach((line, i) => {
      if (/^\s*```/.test(line)) fenced = !fenced;
      if (fenced || /^\s*```|^\s*\||^ {4}/.test(line)) return;
      const text = line.replace(/`[^`]*`/g, ' ');
      for (const [name, re] of RULES)
        if (re.test(text)) out.push(`${file}:${i + 1}: ${name}: ${line.trim().slice(0, 80)}`);
    });
}

function problems(course) {
  const out = [],
    dir = path.join('paths', course);
  for (const f of FILES) {
    const file = path.join(dir, f);
    if (fs.existsSync(file)) walk(JSON.parse(fs.readFileSync(file, 'utf8')), '', null, `${course}/${f}`, out);
  }
  // Kit guides live in the course folder or its practice folder. Installed packages are not course text.
  for (const f of fs.readdirSync(dir, { recursive: true }))
    if (String(f).endsWith('.md') && !/node_modules/.test(String(f))) markdown(path.join(dir, String(f)), out);
  return out;
}

if (process.argv[2] === '--scan') {
  for (const course of fs.readdirSync('paths').filter(c => fs.existsSync(path.join('paths', c, 'path.json'))))
    console.log(String(problems(course).length).padStart(5), course, CLEAN.includes(course) ? '(clean)' : '');
} else {
  const found = CLEAN.flatMap(problems);
  assert.deepEqual(found, [], 'Text that breaks the writing rules:\n' + found.join('\n'));
  console.log(
    `PASS: prose style for ${CLEAN.length} course(s): no dashes as connectors, curly quotes, arrows in prose or listed AI vocabulary.`,
  );
}
module.exports = { problems };
