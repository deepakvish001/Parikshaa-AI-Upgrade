## The idea

`children` is one place to fill. When a part has more, give each one a prop. A prop can hold a word, a number, a drawing or a whole button, so the strip never asks what it got. It asks one question only: did I get anything?

## Step by step

**1. Three places, in order.**

```jsx
export default function Strip({ start, end, children }) {
```

The page writes `start={<BedIcon />}` and `end={hall.beds}`, and the text goes between the tags. The order on the screen is the order in your `li`.

**2. The box belongs to the place.** The yellow square and the dotted line are drawn by `strip-start` and `strip-end`. So the whole element is left out when there is nothing to put in it. Its gap goes with it, as `gap` counts only what is there.

**3. Say exactly what nothing is.**

```jsx
const isFilled = (content) => content !== undefined && content !== null && content !== false;
```

A prop that was not given is `undefined`. An unknown price is `null`. `prices && room.price` gives `false` when the prices are off. All three draw nothing in React. `0` is not among them: React draws it.

**4. The button needs no work.** Its `onClick` was made by the page and comes along inside the element.

## Common mistakes

- **`{end && <div>…</div>}`.** For `0`, `&&` stops at the left side and gives back `0`. React draws a bare number with no box around it.
- **A box in every strip.** Room 8 then ends in a dotted line and nothing.
- **`end !== undefined` alone.** It looks right with the prices on, but `false` keeps an empty box.

## The whole solution

[[code-tabs]]
