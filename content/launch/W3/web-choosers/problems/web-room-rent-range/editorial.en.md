## The idea

A range of two ends is two ordinary sliders and one rule between them. The browser already gives each slider its keys, its name and its role, so do not build any of that again. Two jobs are left: hold the rule, then draw everything from the two values.

## Step by step

**1. Put the moved end back.** At every `input` event the browser has already moved the slider. If it went too far, set its value again:

```js
low.addEventListener("input", () => {
  low.value = Math.min(low.valueAsNumber, high.valueAsNumber - GAP);
  update();
});
```

`Math.min` says "this far, but not past that". The highest end is the mirror picture, with `Math.max` and `+ GAP`. Each listener writes only its own slider, so the other end stays where the person left it. The keys need no code: `End` also sends `input`, and is held back in the same way.

**2. Read numbers, not text.** `low.value` is a string, and `"5000" + 1000` is `"50001000"`. `valueAsNumber` gives a real number.

**3. One function draws all.** It reads both ends, filters the rooms, and writes the lines, the count, the list and the bar. It never asks what changed. Call it once at the end of the script as well, or the page is empty until the first movement.

**4. Turn a rent into a place.** The track begins at ₹3,000, not at 0:

```js
return `${((rent - min) / (max - min)) * 100}%`;
```

The script gives two CSS variables, and the CSS decides what to paint with them.

**5. Write money the Indian way.** `toLocaleString("en-IN")` turns 108000 into 1,08,000. `aria-valuetext` gives a screen reader the same words; without it, it says only "five thousand".

## Common mistakes

- **The `change` event.** For a pulled slider it comes only when the hand lets go, so the list stands still during the pull.
- **Moving the other end along.** Then one pull destroys a choice that was made with care.
- **`high.value - 1000` works, `low.value + 1000` does not.** Minus turns text into a number, plus joins it. One direction looks right, and the other end jumps to ₹15,000.
- **`>` in place of `>=`.** A room for exactly ₹9,000 disappears from "up to ₹9,000".

## The whole solution

[[code-tabs]]
