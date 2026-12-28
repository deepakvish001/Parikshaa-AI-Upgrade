## The idea

`"use client"` does not mean "only in the browser". The server draws the component once for the HTML, and there is no `window` and no `localStorage` there. In the browser React draws it again and joins its drawing to the HTML that is already on the screen. This is called **hydration**, and it works only when both drawings are the same.

So the first drawing must not use anything that only the browser knows. An effect is the right place for that: effects never run on the server, and in the browser they run after the first drawing.

| Moment | Where | `saved` |
|---|---|---|
| HTML is made | server | `[]` |
| first drawing | browser | `[]`, the same |
| effect | browser | read from the store |
| next drawing | browser | the saved stalls |

## Step by step

**1. Begin empty**, as the server does.

**2. Read in an effect**, once:

```tsx
useEffect(() => {
  const kept = localStorage.getItem(KEY);
  if (kept) setSaved(JSON.parse(kept));
}, []);
```

**3. Write where the change happens**, in the press. The store holds only text, so the list goes through `JSON.stringify`:

```tsx
setSaved(next);
localStorage.setItem(KEY, JSON.stringify(next));
```

React also has a hook made for stores outside React, `useSyncExternalStore`. It takes one function for the browser's value and one for the server's. At work you will often meet it inside a ready hook. It can also follow a change made in another tab.

## Common mistakes

- **`localStorage` in the start value of `useState`.** The server runs that too. This page is drawn during the build, so the build stops.
- **The same with `typeof window === "undefined"`.** The build passes and the first visit looks fine. On the second visit the browser's first drawing has saved stalls and the server's has none: a hydration error.
- **An effect that writes `saved` each time it changes, standing before the one that reads.** It also runs at the start, when `saved` is still empty, and wipes the store.
- **Only saving is written, letting go is not.** After opening the page again the stall is back.

[[code-tabs]]
