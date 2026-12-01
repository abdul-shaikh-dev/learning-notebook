# React staged workshop

Extract the complete kit into a new folder. With Node.js 24 and npm:

```powershell
npm ci
npm test
npm run build
npm run dev
```

index.html and main.tsx are downloadable source files for this local Vite project. Run npm run dev to start the workshop. The published notebook serves these files as learning resources. It does not compile their TypeScript in the browser.

The package and lockfile pin React 19.3, TypeScript 5.9, Vite 8.3, Vitest 5.0, jsdom 26 and Testing Library. The repository check compiles, tests and builds these exact downloadable sources. For the smaller beginner app, change the import in main.tsx from AdvancedApp to App.

AdvancedApp supports in-memory add, toggle, remove and search. It also prepares and validates a JSON backup. The tracker and the backup format share a limit of 1,000 records, and the title draft is kept when the tracker is full. An invalid title sets aria-invalid and a linked alert, and focus returns to the input. A successful Enter submission clears the error. Changing the selection keeps the title draft. No import replaces work without asking.

RemoteLesson is a small async screen selected by URL. By default it uses local demo data with a delay. Inject a Loader to control success, failure and ordering. Cleanup aborts the old request and ignores its callback, even if the adapter ignores cancellation. pushState updates the component directly, and a popstate listener handles Back and Forward. Query parameters keep the selection on remount and on a refresh from a direct link. The root Vite URL avoids any need for server path rewrites. Deploying under a subpath needs a matching Vite base setting.

ui.test.tsx has five deterministic jsdom component tests:

- a late response for A after B
- a direct-link remount and real history Back and Forward
- failure and retry
- Enter validation, with the linked accessible error, focus and a kept draft
- empty filters and an invalid backup

Promises control the A and B ordering without timed sleeps. Run npm test. Then remove the cleanup guard for a moment, and show that the A and B regression test fails before you put the guard back. The domain tests check the immutable reducer and the decoder boundaries separately.

These tests simulate DOM, history and keyboard interactions. They do not certify accessibility in a real browser, check a server refresh or test a screen reader. Check these by hand in a browser: Tab order, Enter, Space on a checkbox, visible focus, error announcements, Back and Forward, and a refresh from a direct link. Record the browser, its version and what you saw, next to the component test results.

Persistence, schema migration, real API validation and authorisation, conflicts between unsaved edits, and release and rollback evidence are advanced practice extensions. Changes stay in memory, so copy the backup before you refresh. The fake remote demo holds no secrets and gives no server security. These scaffold tests alone do not make a release ready for production.

## Graduated JavaScript and advanced bridges

Start with `node javascript-steps.js`. Predict each result, then change an assertion so that it fails. Work through conversion and blank input, `filter` and `map`, immutable updates and a rejected promise before you move to React state.

Run `node --experimental-strip-types performance-runner.js` for a fixed filter over 10,000 rows. This separate made-up array is not tracker data. `MAX_LESSONS = 1000` is still the validation contract. Repeat several runs on the same build and device, and record the result count and filter time. Then use React Profiler on a separate UI interaction to measure rendering and input response. One console timing does not prove a gain that users can see.

The guided persistence milestone is `persistence-bridge.ts`. It migrates a v1 backup into validated v2 local storage, reloads it, and rejects unsupported or malformed data. Its tests use an in-memory storage double. To connect it to the UI, follow these steps:

1. Initialise the reducer state from `loadLocal` in a guarded initialiser.
2. Save only validated, committed rows in an effect.
3. Add a clear recovery message for parse or quota errors.

Test refresh, invalid storage, a full quota and unsaved title drafts before you rely on persistence in the UI. Local storage belongs to one browser. It is not a server backup.

The guided remote milestone is `http-loader.ts`. Replace the local `RemoteLesson` loader with `makeHttpLoader('/api')` only after a training endpoint returns `GET /api/lessons/:id` as `{id,title}`. Check a 200, a 404, a malformed body, a late response and an abort. The adapter checks the response shape and identity. A server must still authorise every read and write and validate every change. Client validation is not authorisation. The existing demo stays as the offline route.

For the advanced project, show the connected UI and the tests for migration, recovery and remote errors. Document how you handle draft conflicts, API authorisation tests, browser checks, release rollback and the limits of your evidence. Real authentication and deployment are optional external exercises, and these local files do not show them. Sources: [React Effects](https://react.dev/learn/synchronizing-with-effects), [React Profiler](https://react.dev/reference/react/Profiler), [MDN Storage](https://developer.mozilla.org/en-US/docs/Web/API/Storage).
