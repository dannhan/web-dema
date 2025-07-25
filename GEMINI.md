Please do X, but do not read src/admin/articles/[id]/edit/ by any condition, unless i explicitly tell you to do so.
Instead of checking type error and lint error using "bun run build", just run "bunx tsc --noEmit && bun run lint" instead.
