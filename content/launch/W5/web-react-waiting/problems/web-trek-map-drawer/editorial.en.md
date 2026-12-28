## The idea

`import TrailMap from "./trail-map"` at the top of a file means: this page cannot start without the map. `import("./trail-map")`, written as a call, means: bring it now, and tell me when it is here. React can take such a promise and turn it into a component that you use like any other.

## Step by step

**1. Make a component out of the fetch.**

```tsx
const TrailMap = lazy(fetchMap);
```

This line fetches nothing. React calls `fetchMap` when it wants to draw `<TrailMap />` for the first time, and that happens when the drawer opens. It keeps the answer, so later openings use the same file.

**2. Say what stands there meanwhile.**

```tsx
<section className="drawer" aria-label="Map">
  <Suspense fallback={<p role="status">Unrolling the map…</p>}>
    <TrailMap />
  </Suspense>
</section>
```

While something inside `Suspense` is not ready, React shows the `fallback` in its place. All that stands outside is not touched. So the place of `Suspense` decides how much of the page waits. Here that is the inside of the drawer, and nothing more.

**3. Keep the `lazy` line outside the component.** Each letter in the notes draws `TrekPage` again. A `lazy` inside would make a new lazy component every time. For React its file is not there yet, so the map gives way to the waiting text and the file is fetched again, at every single letter. Outside, the line runs once, when the file is read.

## Common mistakes

- **`lazy` inside the component.** It looks right until the first letter is typed.
- **`Suspense` around the whole page.** The map comes just the same, but days and notes vanish while it does.
- **`const file = fetchMap()` at the top.** The call is made as soon as the page opens, whether anybody wants a map or not.
- **Fetching in an effect of the drawer.** The drawer goes away when it is closed, and what it remembered goes with it. The next opening fetches again.

## Without lazy

State works too: keep the component in `TrekPage`, above the drawer, and fetch at the first press. Two things to watch: write `setMap(() => file.default)`, because React calls a function that you hand to a setter, and remember that you have asked, not only that the map has come.

## The whole solution

[[code-tabs]]
