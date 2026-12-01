# From a value to a state transition

Use the existing pinned practice project. Run `npm ci`, then `npm test -- foundation-data.test.ts` and `npm run build`.

Work through `values`, `functions`, `typescript` and `state` in that order. The focused files do not render React. They isolate the input and state decisions that components depend on.

Four tests cover zero against missing input, rejecting numeric strings and extra fields, keeping frozen inputs unchanged, and repeated completion. A passing test command proves the runtime examples. The build checks the TypeScript contracts separately.

Make a change of your own. Add `{type:'set-minutes', id:string, minutes:number}`. Accept integer minutes from 0 to 1440. Reject NaN, fractional, negative and oversized values before any row changes. An unknown ID leaves the contents unchanged. Add tests for 0, 1440, 1441 and a frozen input. The exhaustive switch should fail to compile until the new action has a branch. This bridge has no server validation, persistence or concurrent edits.
