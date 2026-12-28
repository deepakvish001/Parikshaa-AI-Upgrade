## The idea

A shelf can lie one step deep or four. You cannot make a folder for each depth, so `[...path]` catches the whole rest and hands it to you as a list. Your page walks down that list, one name at a time.

Before it draws anything, it settles the three cases in which there is nothing to draw: gone for now, moved for good, not there.

## Step by step

**1. Now or for good?** Both send the visitor on, but they promise different things.

| Function | Status | What the browser does |
|---|---|---|
| `redirect()` | 307 | asks the old address again next time |
| `permanentRedirect()` | 308 | may remember the new one and never ask again |

This week's shelf is another one next Monday, so a 308 would keep people at the old shelf.

**2. Old names.** Turn every part into today's name, then compare the whole address. So the rest is kept, and two old names need one step only.

```tsx
const today = path.map(nameToday).join("/");
if (today !== asked) permanentRedirect(`/craft/${today}`);
```

**3. Walk down.** Look for the first name in `firstRow`, for the next one in `shelf.shelves`, and so on. Remember every shelf on the way. When one is missing, call `notFound()`: the status is 404 and `app/not-found.tsx` shows.

**4. Links from the same list.** The shelves on the way are the line "You are here". The link of the second one holds the first two names, and so on.

`redirect`, `permanentRedirect` and `notFound` work by **throwing**, so no `return` is needed after them. It also means that a `try` around them catches them.

## Common mistakes

- **`redirect()` for the old names.** People arrive, but the status 307 tells search engines to keep the old address.
- **The rest forgotten.** `/craft/floor/carpets/panja` must not end at `/craft/floor/durries`. Whoever saved a deep link wants that very shelf.
- **Stopping at the last name you know.** A wrong address then shows the shelf before it with status 200, as if all were well.
- **Links from the shelf's own name.** `/craft/mats` is right only in the first row. A link needs the whole way.

[[code-tabs]]
