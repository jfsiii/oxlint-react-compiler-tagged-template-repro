# oxlint `react/react-compiler` false positive: hook used as a tagged template

Repro for a `react/react-compiler` false positive introduced in oxlint **1.73.0**.

Tracking issue: https://github.com/oxc-project/oxc/issues/24473

A `use`-prefixed function used as a **tagged template** (`` useX`...` ``) is flagged as
"Hooks may not be referenced as normal values, they must be called." A tagged template
`` fn`...` `` is a call to `fn`, so the hook is being called, not passed around as a value.

`repro.tsx` uses framer-motion's `useMotionTemplate` verbatim from the docs. Motion's own
documentation defines it as a called tagged template (https://motion.dev/docs/react-use-motion-template):

> useMotionTemplate is a "tagged template", meaning it is **called** as a string template rather than a normal function.

So the documented, idiomatic usage of the hook is exactly what the rule flags.

## Reproduce

No install needed — the rule is AST-based, so it fires without `framer-motion` present.

```sh
npx oxlint@1.73.0 --config .oxlintrc.json --react-plugin repro.tsx
```

Output:

```
repro.tsx:7:23: error react(react-compiler): Hooks: Hooks may not be referenced as normal values, they must be called.
repro.tsx:14:20: error react(react-compiler): Hooks: Hooks may not be referenced as normal values, they must be called.
```

Clean on the previous release:

```sh
npx oxlint@1.72.0 --config .oxlintrc.json --react-plugin repro.tsx
# no diagnostic
```

## Files

- [`repro.tsx`](./repro.tsx) — two idiomatic `useMotionTemplate` examples, verbatim from the Motion docs.
- [`.oxlintrc.json`](./.oxlintrc.json) — enables `react/react-compiler`.

## Expected

A hook invoked as a tagged template should be treated as called, not as a hook
referenced as a value. No diagnostic.
