## The idea

A table reads in two directions: across a row, and up to the header. On a phone there is no room for the header above each value. So the header comes **to** the value: each cell shows the name of its own column. The names are already in the HTML, and CSS only has to print them.

## Step by step

All of this stands in `@media (max-width: 639.98px)`, so the wide table is never touched. The `.98` also catches a width such as 639.5 px, which browser zoom can give.

**1. Rows stop being table rows.**

```css
.rates, .rates caption, .rates tbody, .rates tr, .rates tbody th {
  display: block;
}
.rates tbody tr + tr { margin-top: 12px; }
```

A real table row takes no margin. A block does. The caption is in the list too, or it squeezes itself into a narrow column.

**2. A line with two ends.**

```css
.rates td {
  display: flex;
  justify-content: space-between;
}
.rates td::before { content: attr(data-label); }
```

`attr(data-label)` reads the attribute of the cell itself. The made text is a flex item too, the first one, so it goes to the left and the value to the right. The second table has other columns and needs no extra line.

**3. Hide the header for the eye only.**

```css
.rates thead {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
```

`display: none` would take it away for screen readers too. Here it is still in the page, only too small to see.

## Why the HTML is full of roles

A screen reader tells a listener "Lowest, column 4". It knows this because the elements are a table. With `display: block` some browsers forget that and pass on plain text. The attributes `role="table"`, `role="row"`, `role="cell"` and so on say it again, so the meaning does not hang on the CSS.

## When cards are the wrong answer

Cards are good for reading one crop. To compare the highest price of ten crops, the eye must run down a column, and cards break that. Then let the table be wide and scroll it in a box of its own:

```html
<div class="scroll" role="region" aria-label="Grain rates" tabindex="0">
  <table>…</table>
</div>
```

```css
.scroll { overflow-x: auto; }
```

The page itself stays still. `tabindex="0"` lets a keyboard user reach the box and scroll with the arrow keys. The role and the label say what the box is.

## Common mistakes

- **`display: none` on `thead`.** It looks the same, but the column headers are gone for those who listen.
- **Names typed in the CSS.** `td:nth-child(3)::before { content: "Came in"; }` is right in one table. In the second one the third column is "Crates".
- **`::before` outside the media query.** On a laptop each value then has its column name twice.
- **`max-width: 640px`.** It includes 640 itself. `width < 640px` says exactly what is meant.

## The whole solution

[[code-tabs]]
