## The idea

An error boundary is a wall. What throws below it is replaced by the message, and everything outside stays untouched. So two questions decide this page: **what stands inside the wall**, and **what starts it again**.

## Step by step

**1. The boundary.** `getDerivedStateFromError` turns the throw into state, and `render` picks the message or the children. It catches both failures here: `use` throws the error of a failed promise, and `PaperRows` throws while drawing a broken paper.

**2. Only the papers go inside.** The heading and the note stand outside. When React replaces the children, whatever they held is gone, so a note inside would lose its text.

**3. A fresh question.** The promise belongs to a district and an attempt:

```tsx
const answer = useMemo(() => askDesk(desk.id, district), [desk.id, district, attempt]);
```

A promise that has failed stays failed for ever. Try again must make a new one, and raising `attempt` does that for this desk alone.

**4. A fresh boundary.** `failed: true` does not go away by itself. A `key` made of the district and the attempt gives React another boundary, with clean state, and the desk waits again. The key sits on the boundary and not on the desk, so the note survives.

## Another way

Load in an effect and keep `waiting`, `failed` or the papers in state. That handles the error of the answer, but not the broken paper: it breaks while drawing, after the answer arrived well. The boundary is needed all the same.

## Common mistakes

- **Clearing `failed` but keeping the promise.** The same error comes back at once.
- **One attempt number for the whole office.** Every desk loads again, and open papers close.
- **`try` and `catch` around the JSX.** The children are drawn later, so nothing is caught there.
- **Forgetting the district.** The new district is loaded, but the old message hides it.

## The whole solution

[[code-tabs]]
