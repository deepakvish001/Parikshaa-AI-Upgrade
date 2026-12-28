## The idea

There are two days on this page: the one the user **wants** and the one that is **shown**. The buttons follow the first at once. The heading and the table follow the second, and that one may only change when its data is there.

## Step by step

**1. Keep the promise, not only the answer.** A `Map` outside the component holds one promise for each day. A second visit finds the same promise, already answered, so no request goes out. It also has to live outside: a component that is waiting for the first time loses its state, and would ask for ever.

**2. Read it with `use`.**

```tsx
const { name, tides } = use(tidesOf(day));
```

While the promise is open, React shows the `fallback` of the `Suspense` above. That is the text for the first opening. Heading and rows come from one answer, so they cannot disagree.

**3. Change the shown day in a transition.**

```tsx
setWanted(day);
startTransition(() => setShown(day));
```

Without the transition, `Suspense` would hide the old table and show the fallback again. In a transition React prepares the new sheet in the background, leaves the old one on the page, and gives you `waiting` meanwhile. If you press Next day twice, the newer update replaces the older one, so a late Tuesday cannot push Wednesday away.

## Another way

`useDeferredValue(wanted)` gives the shown day without a second state. An effect works as well: keep the old table in state, store answers by day, and let the cleanup mark an answer as no longer wanted.

## Common mistakes

- **Heading from the wanted day, rows from the shown one.** For a moment Monday's tides stand under "Tuesday": dangerous for a boat.
- **`use(askForDay(day))`.** Each drawing makes a new promise, so it never ends.
- **Counting from the shown day.** Next day pressed twice moves one day only.
- **No cleanup in an effect.** The last answer wins, not the last press.

## The whole solution

[[code-tabs]]
