## The idea

You could give each of the 24 items its row and its column. Then every new plan would need new CSS. Better: **let the items flow, and let only the special ones say how big they are**. A normal item takes one place. A `double` takes two rows. A `wide` one goes from the first line to the last.

## Step by step

**1. Five days.** A column may grow, but has a smallest width:

```css
.plan {
  display: grid;
  grid-template-columns: repeat(5, minmax(112px, 1fr));
  gap: 8px;
}
```

The browser puts the items into the grid in the order of the HTML: Monday to Friday, then the next row. After the names, each period fills one row.

**2. A long period.**

```css
.double {
  grid-row: span 2;
}
```

`span 2` says only "two rows from wherever I land". The place under it is now taken. When the next row is filled, the browser jumps over it, and Wednesday's item stands under Wednesday.

**3. Lunch.**

```css
.wide {
  grid-column: 1 / -1;
}
```

These are numbers of lines, not of columns. Five columns have six lines. `-1` is the last one, counted from the end, so this stays true if the school adds Saturday to the columns. `span 5` works as well, but the 5 must then be changed by hand.

One limit: `-1` counts only the columns or rows you wrote yourself. We wrote no rows, so `grid-row: 1 / -1` would not reach down to the last period.

**4. The small screen.** Five days need 5 × 112 + 4 × 8 = 592 px. A phone has less, so the box around the plan gets the scrolling:

```css
.scroll {
  overflow-x: auto;
}
```

`auto` shows scrolling only when it is needed. The HTML gives this box `tabindex="0"` and a name, so the arrow keys can move it too.

## Common mistakes

- **`grid-column: 1 / 5`.** It ends where Friday begins. For five columns the last line is 6, or `-1`.
- **`grid-row: 4` for lunch.** It is right for class 8 B. Class 5 A has assembly as well, and both wide items land on row 4, one over the other.
- **`minmax(0, 1fr)` for the days.** Nothing scrolls, but on a phone a day is about 62 px wide and the words run out of their boxes.
- **No scrolling on `.scroll`.** The days keep their width, and the whole page moves sideways, title and all.

## The whole solution

[[code-tabs]]
