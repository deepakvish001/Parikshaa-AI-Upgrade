## The idea

Add up the old row: 50 + 30 + 20 is 100 per cent. The columns alone fill the row, and then two gaps of `16px` come on top. The row needs 32 px that it does not have, so the last column is pushed out.

Per cent is always counted from the **full** width. It does not know the gap. The unit `fr` does: it shares only **what is left after the gaps**.

## Step by step

**1. Write shares in place of per cent.** The proportion stays the same, 5 to 3 to 2:

```css
.row {
  display: grid;
  column-gap: 16px;
  grid-template-columns: 5fr 3fr 2fr;
}
```

On a row of 311 px the grid first takes away 32. The remaining 279 px make 10 shares of 27.9 px. Columns and gaps are now exactly as wide as the row, at any width.

**2. Try the small phone.** At 320 px the November bill still has a crooked row. The word "Thuvaramparuppu" needs more room than its 5 shares, and its column grows.

This is a rule of grid: a column in `fr` does not become narrower than its content's smallest width, and for text that is usually its longest word. Each `.row` is a grid of its own, so only this one row moves, and its quantity no longer stands below the others.

**3. Allow the column to be smaller than the word.** `minmax` gives a column a smallest and a largest size. Make the smallest `0`:

```css
.row {
  grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 2fr);
}
```

Now the share always wins. The word must fit into it, and the given `overflow-wrap: break-word` breaks it into two lines.

There is a second way with the same result. Keep `5fr 3fr 2fr` and allow the cells themselves to be small:

```css
.row > * {
  min-width: 0;
}
```

## Common mistakes

- **Only `5fr 3fr 2fr`.** It looks right on a laptop, and the October bill is right everywhere. One long word on a narrow phone shows the fault.
- **Removing the gap.** 100 per cent fits again, but the columns now touch, and a long item runs straight into its quantity.
- **Smaller per cent values.** `46.3% 27.8% 18.5%` looks right on one laptop. The gap stays `16px` while the row shrinks, so on a phone the prices run past the end of the line again.
- **`auto` columns.** Every row measures its own words, so every row gets different columns.

## The whole solution

[[code-tabs]]
