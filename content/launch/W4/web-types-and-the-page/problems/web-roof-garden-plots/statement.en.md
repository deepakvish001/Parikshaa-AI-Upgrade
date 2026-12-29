**Write `listen` in `map.ts`**: choosing garden plots on a map of a roof, by mouse and keyboard. The other files are fixed, and `texts.ts` makes every text for `#said`.

Each button in `#map` has `data-plot` (its name), `data-row`, `data-col` and `data-area`. They stand in map order, row by row. Blocks such as the tank are no plots.

**Choosing**, by a click, Enter or Space:

- A free plot is chosen, a chosen one is let go. `aria-pressed` says which, and `#said` shows `chosenText`, names in map order.
- A family gets at most `LIMIT`, 12 m² in all. A plot that does not fit is refused, and `#said` shows `tooBigText`.
- A plot with `aria-disabled="true"` can have the focus but is never chosen: `#said` shows `takenText`.

**Moving**

- Arrows move the focus to the **nearest plot** of the same row or column in that direction, over any block between. If none, the focus stays.
- Home and End go to the first and last plot of the row.
- One plot has `tabindex="0"`, all others `-1`. At first it is `A1`, then always the plot last moved to or clicked.

**The types must agree**, and nothing silences them: no `any`, no `as`, no `@ts-` comment, no `!` after a value.

**Example.** ArrowDown on `A2` leads over the stairs to `C2`. Enter there gives `C2: 3 m², 9 m² left.`
