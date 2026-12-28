## The idea

The place depends on the size, and the size is known only when the text is on the page. So the order must be: write, measure, correct. The visitor should see only the end of it. `useLayoutEffect` runs at exactly that moment: React has changed the page, and the browser has not painted it yet.

## Step by step

**1. Measure both boxes.** The ref gives the tag, and its parent is the map:

```tsx
const x = (gate.x / 100) * map.clientWidth;
const above = y - GAP - box.offsetHeight;
```

**2. Hold the tag between the sides.** Start from the middle, then use the smaller of that and the last place on the right, then the larger of that and `EDGE`:

```tsx
left: Math.max(EDGE, Math.min(x - box.offsetWidth / 2, mostRight)),
top: above >= EDGE ? above : y + GAP,
```

**3. Set the state.** A state set in a layout effect is drawn at once, still before the paint. The page is built twice and painted once.

**4. Measure for each gate.** The effect reads `gate`, so `[gate]` is its list.

A layout effect makes the browser wait. Keep it for measuring, and use `useEffect` for all else. A ref callback that measures works as well, as it runs at the same moment.

## Common mistakes

- **`useEffect`.** Every place is right in the end, yet the camera counts. The new text is painted at the old place first, and then the tag jumps. On a fast computer you may not notice. (After a click React often runs effects before the paint. The guide's news is no click, so here it shows.)
- **`[]` as the list.** Only the first gate is measured. The guide walks on, and the tag stays at Lal Darwaza.
- **Only the right side guarded.** At Surya Pol the tag loses its left part.
- **A guessed size.** 220 by 80 px fits most notes. The long one at Hathi Pol then lies on the gate.

## The whole solution

[[code-tabs]]
