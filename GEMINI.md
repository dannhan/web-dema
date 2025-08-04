Please do X, but do not read src/admin/articles/[id]/edit/ by any condition, unless i explicitly tell you to do so.
Instead of checking type error and lint error using "bun run build", just run "bunx tsc --noEmit && bun run lint" instead.

## 🔁 tRPC + TanStack Query (React Query) API Change — Remember This Forever

### 📌 Summary:

tRPC **changed its API** for React Query integration. The old `.useQuery()` and `.useMutation()` methods are deprecated in favor of **explicit usage** with TanStack Query's hooks.

---

## 📉 Old API Style (Deprecated):

```ts
// Legacy usage before full TanStack Query integration
const { data } = trpc.example.hello.useQuery();
```

- React Query was abstracted behind the scenes.
- Less flexibility for caching, query options, or custom behaviors.

---

## ✅ New API Style (tRPC v10+ with React Query v5+):

```ts
import { useQuery } from "@tanstack/react-query";

const { data } = useQuery(trpc.example.hello.queryOptions());
```

- Use `queryOptions()` to generate the config for `useQuery`.
- This allows full control over caching, stale times, retry, etc.
- Fully typed and composable with standard React Query workflows.

---

## ⚠️ Mutation Usage:

```ts
import { useMutation } from "@tanstack/react-query";

const mutation = useMutation(trpc.user.update.mutationOptions());
```

- `mutationOptions()` replaces `.useMutation()`.

---

## 🛠️ Invalidation & Utils:

```ts
const utils = api.useUtils();
await utils.user.getAll.invalidate();
```

- Use `api.useUtils()` to access `invalidate`, `setQueryData`, etc.

---

## 🧠 Agent Action Rule

- **NEVER assume** `.useQuery()` or `.useMutation()` exist on tRPC procedures.
- Instead, **always use** `queryOptions()` and `mutationOptions()` inside `useQuery()` and `useMutation()` from TanStack.
- If a user attempts `.useQuery()`, warn them it’s **legacy/deprecated** and guide them to the new format.

---

## 💡 Example Migration

### Before:

```ts
const { data } = trpc.post.getAll.useQuery();
```

### After:

```ts
const { data } = useQuery(trpc.post.getAll.queryOptions());
```

---
