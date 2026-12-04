// Explicit per-path publish lists keep drafts and authoring files out of the site.
const fs = require('node:fs'),
  path = require('node:path');
const { root, readPaths } = require('./manifest.cjs');
const out = path.join(root, '_site');
const files = [
  'assets/js/escape-text.js',
  'assets/js/notebook-practice.js',
  'assets/js/browser-python-worker.js',
  'assets/css/notebook-practice.css',
  'assets/js/notebook-theme.js',
  'assets/css/tokens.css',
  'assets/css/notebook-theme.css',
  'assets/css/series.css',
  'assets/fonts/cabin-latin.woff2',
  'assets/fonts/cabin-italic-latin.woff2',
  'assets/fonts/cabin-OFL.txt',
  'assets/fonts/literata-latin.woff2',
  'assets/fonts/literata-italic-latin.woff2',
  'assets/fonts/literata-OFL.txt',
  'assets/css/notebook-scenes-dark.css',
  'assets/css/notebook-finance-dark.css',
  'manifest.webmanifest',
  'offline.html',
  'assets/css/pwa.css',
  'assets/js/notebook-pwa.js',
  'assets/icons/notebook-192.png',
  'assets/icons/notebook-512.png',
  'assets/icons/notebook-maskable-512.png',
  'assets/js/concrete-scenes.js',
  'assets/js/scenes-dsa.js',
  'assets/css/scenes-dsa.css',
  'assets/js/scenes-apps.js',
  'assets/css/scenes-apps.css',
  'assets/js/scenes-infra.js',
  'assets/css/scenes-infra.css',
  'assets/js/scenes-patterns.js',
  'assets/css/scenes-patterns.css',
  'assets/js/scenes-data.js',
  'assets/css/scenes-data.css',
  'assets/js/scenes-engineering.js',
  'assets/css/scenes-engineering.css',
  'assets/js/scenes-practice.js',
  'assets/css/scenes-practice.css',
  'assets/vendor/mermaid.tiny.js',
  'assets/vendor/mermaid-LICENSE.txt',
  'assets/js/notebook-mermaid.js',
  'assets/css/notebook-mermaid.css',
  'assets/vendor/highlight.min.js',
  'assets/vendor/highlight-LICENSE.txt',
  'assets/js/code-panels.js',
  'assets/css/code-panels.css',
  'index.html',
  'course.html',
  'handbook.html',
  'assets/js/notebook-loader.js',
  'content/search.js',
  'assets/js/notebook-search.js',
  'assets/js/notebook-backup.js',
  'assets/js/notebook-review.js',
  'assets/js/catalog.js',
  'assets/js/learning-tools.js',
  'assets/css/styles.css',
  'assets/css/library.css',
  'assets/css/atlas-ui.css',
  'assets/css/home.css',
  'assets/css/lesson.css',
  'assets/css/search.css',
  'assets/css/progress.css',
  'assets/js/notebook-progress.js',
  'assets/js/notebook-shortcuts.js',
  'assets/css/finance-notebook.css',
  'assets/css/concept-explorer.css',
  'assets/js/library-map.js',
  'practice/sample-positions.csv',
  'practice/answers.md',
];
for (const [file, source] of Object.entries(require('./lazy-catalog.cjs').lazyFiles())) {
  if (!fs.existsSync(path.join(root, file)) || fs.readFileSync(path.join(root, file), 'utf8') !== source)
    throw Error('Stale course chunk: ' + file);
  files.push(file);
}
for (const p of readPaths())
  if (p.status === 'ready') for (const file of p.publicFiles) files.push('paths/' + p.id + '/' + file);
if (fs.readFileSync(path.join(root, 'content/search.js'), 'utf8') !== require('./search-index.cjs').searchSource())
  throw Error('Run node scripts/sync-catalog.cjs first.');
if (path.dirname(out) !== root || path.basename(out) !== '_site') throw Error('Invalid output path');
if (fs.existsSync(out) && fs.lstatSync(out).isSymbolicLink()) throw Error('Refusing linked output');
for (const file of files) {
  const src = path.join(root, file);
  if (!fs.statSync(src).isFile() || !fs.realpathSync(src).startsWith(root + path.sep))
    throw Error('Unsafe or missing file: ' + file);
}
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of files) {
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, file), target);
}
fs.writeFileSync(path.join(out, '.nojekyll'), '');
// Every published page carries the site's Content Security Policy (#158).
for (const html of files.filter(f => f.endsWith('.html'))) {
  const problem = require('./csp.cjs').problem(fs.readFileSync(path.join(out, html), 'utf8'));
  if (problem) throw Error(html + ' ' + problem);
}
// Asset version tokens (#156): source pages carry none. Each local script, stylesheet and lesson asset a page names
// gets ?v= and 12 hex characters of its content hash, so a browser fetches it again exactly when it changes.
// Pages are stamped before the offline inventory hashes them.
const crypto = require('node:crypto'),
  version = f =>
    crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(out, f)))
      .digest('hex')
      .slice(0, 12);
for (const html of files.filter(f => f.endsWith('.html'))) {
  const file = path.join(out, html),
    page = fs.readFileSync(file, 'utf8');
  if (/\?v=/.test(page)) throw Error('Remove the hand-written ?v= token from ' + html + '; the build adds it.');
  fs.writeFileSync(
    file,
    page.replace(/((?:src|href|content)=")([^"?#:]+\.(?:js|css))"/g, (m, attr, ref) => {
      const target = path.posix.join(path.posix.dirname(html), ref);
      return fs.existsSync(path.join(out, target)) ? attr + ref + '?v=' + version(target) + '"' : m;
    }),
  );
}
const offline = require('./pwa-build.cjs').buildPwa(root, out, files);
// A worker whose inventory does not match the published bytes can never install, so no device would update.
for (const [file, { hash, bytes }] of Object.entries(offline.files)) {
  const data = fs.readFileSync(path.join(out, file));
  if (data.length !== bytes || crypto.createHash('sha256').update(data).digest('hex') !== hash)
    throw Error('Offline inventory does not match the published ' + file);
}
for (const html of files.filter(f => f.endsWith('.html'))) {
  for (const m of fs.readFileSync(path.join(out, html), 'utf8').matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const ref = m[1].split(/[?#]/)[0];
    if (/^(https?:|data:|\$)/.test(ref) || ref.includes('${')) continue;
    if (ref.startsWith('/') || !fs.existsSync(path.resolve(out, path.dirname(html), ref)))
      throw Error('Missing/nonportable reference: ' + html + ' → ' + ref);
  }
}
console.log(`Built ${files.length + 2} public files. Draft paths, tests, documentation and Git history excluded.`);
