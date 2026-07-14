# oxlint `react/react-compiler` false positive: hook used as a tagged template

Minimal repro for a `react/react-compiler` false positive introduced in oxlint **1.73.0**.

A `use`-prefixed function used as a **tagged template** (`` useX`...` ``) is flagged as
"Hooks may not be referenced as normal values, they must be called." A tagged template
`` fn`...` `` is a call to `fn`, so the hook is being called, not passed around as a value.

## Files

- [`repro.tsx`](./repro.tsx) — dependency-free repro (no framer-motion needed).
- [`.oxlintrc.json`](./.oxlintrc.json) — enables `react/react-compiler`.

## Reproduce

```sh
npx oxlint@1.73.0 --config .oxlintrc.json --react-plugin repro.tsx
```

Output:

```
repro.tsx:6:19: error react(react-compiler): Hooks: Hooks may not be referenced as normal values, they must be called.
```

Clean on the previous release:

```sh
npx oxlint@1.72.0 --config .oxlintrc.json --react-plugin repro.tsx
# no diagnostic
```

## Real-world trigger

framer-motion's `useMotionTemplate` is designed to be used as a tagged template:

```tsx
const topPercent = useMotionTemplate`${yClamped}%`;
```

This is idiomatic framer-motion and now errors under oxlint 1.73.0.

## Expected

A hook invoked as a tagged template should be treated as called, not as a hook
referenced as a value. No diagnostic.
