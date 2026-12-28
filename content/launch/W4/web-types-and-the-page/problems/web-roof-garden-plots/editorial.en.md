## The idea

Two things must be known all the time: which plots are chosen, and which one plot Tab reaches. Clicks and keys only change these two. If every way in goes through the same two functions, `goTo` and `press`, they can never disagree.

## Step by step

**1. Leave the text world once.** `toPlot` reads the `dataset` of a button and gives a `Plot` with numbers. The rest of the file has no `string | undefined`, and `plot.col > from.col` compares numbers.

**2. From an event to a plot.** `event.target` may be the name inside a button, the button, or the water tank. `plotOf` answers with a `Plot`, or `undefined` for the tank. Both listeners ask it, and both leave when there is no plot.

**3. The nearest plot.** The list is in map order. So the first plot of the row with a larger column is the nearest on the right, and the last one with a smaller column is the nearest on the left:

```ts
case "ArrowRight": return row.find((plot) => plot.col > from.col) ?? from;
case "ArrowLeft": return row.filter((plot) => plot.col < from.col).at(-1) ?? from;
```

Nothing here knows about the tank. `?? from` is the edge of the roof: `find` and `at` may give `undefined`, and TypeScript makes you say what then. For any other key `goal` gives `undefined`, and the browser does with it what it likes: that is how Tab still works.

**4. One Tab stop.** `goTo` gives `0` to one plot, `-1` to the others, and then the focus. A click goes through it too.

**5. Enter and Space need no line.** A `button` turns both into a click.

**6. The type of the key event.** `map` is an `Element`, and for it TypeScript promises only an `Event` on `keydown`. `instanceof KeyboardEvent` asks, and `key` is there. An `HTMLElement` would promise the right type by itself.

## Common mistakes

- **Enter handled on `keydown` as well.** The click comes too: chosen and let go in one press.
- **Looking at `col + 1` only.** The focus is stuck in front of the tank.
- **`focus()` without the `tabindex`.** Tab then goes to another plot, and Shift+Tab comes back to the old one.
- **`as Plot`, `as KeyboardEvent`.** Both are true today. The compiler can no longer tell you when they stop being true.

## The whole solution

[[code-tabs]]
