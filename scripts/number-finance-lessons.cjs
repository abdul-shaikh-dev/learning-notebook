#!/usr/bin/env node
// Financial foundations lesson titles carry their position ("18. IPV: …"), and lessons cite each other as
// "lesson 9 (Translate an input move into money)". Adding a lesson shifts every later number, so this script
// renumbers titles from their order and rewrites each citation from the title it names.
//
//   node scripts/number-finance-lessons.cjs --write   renumber path.json in place
//   node scripts/number-finance-lessons.cjs --check   fail when a title or citation is out of step
const fs = require('node:fs'),
  path = require('node:path');

const FILE = path.join(__dirname, '..', 'paths', 'financial-foundations', 'path.json');
const bare = title => title.replace(/^\d+\.\s+/, '');

function renumber(course) {
  const numbers = new Map(course.lessons.map((l, i) => [bare(l.title), i + 1]));
  const cite = text =>
    text.replace(/\blesson (\d+) \(([^)]+)\)/g, (match, n, title) => {
      if (!numbers.has(title)) throw Error('A citation names no lesson: ' + match);
      return 'lesson ' + numbers.get(title) + ' (' + title + ')';
    });
  const walk = v =>
    typeof v === 'string'
      ? cite(v)
      : Array.isArray(v)
        ? v.map(walk)
        : v && typeof v === 'object'
          ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
          : v;
  const lessons = course.lessons.map((l, i) => walk({ ...l, title: i + 1 + '. ' + bare(l.title) }));
  return { ...course, lessons };
}

// A citation without its title cannot be renumbered, so it must not appear at all.
const UNTITLED = /\blessons? \d+(?!\d| \()/;

function problems(course) {
  const fixed = renumber(course);
  return course.lessons.flatMap((l, i) => [
    ...(JSON.stringify(l) !== JSON.stringify(fixed.lessons[i])
      ? [l.id + ' has a stale number in its title or a citation']
      : []),
    ...(UNTITLED.test(JSON.stringify(l)) ? [l.id + ' cites a lesson by number without its title'] : []),
  ]);
}

if (require.main === module) {
  const mode = process.argv[2];
  if (!['--write', '--check'].includes(mode)) throw Error('Usage: number-finance-lessons.cjs --write|--check');
  const source = fs.readFileSync(FILE, 'utf8'),
    course = JSON.parse(source),
    eol = source.includes('\r\n') ? '\r\n' : '\n';
  if (mode === '--write') fs.writeFileSync(FILE, JSON.stringify(renumber(course), null, 2).replace(/\n/g, eol) + eol);
  else {
    const found = problems(course);
    for (const p of found) console.error(p);
    process.exitCode = found.length ? 1 : 0;
  }
}
module.exports = { renumber, problems };
