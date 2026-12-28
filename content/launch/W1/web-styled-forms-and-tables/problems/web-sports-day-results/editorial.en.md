## The idea

A sticky cell moves with its table until it reaches an edge, and there it stops. Which edge? The edge of the **nearest ancestor that has an `overflow` other than `visible`**. So first there must be a box that scrolls, and then nothing between that box and the cell may have an `overflow` of its own.

## Step by step

**1. The box.** `max-height` is a limit, not a height. A short table keeps its short box:

```css
.box {
  max-height: 336px;
  overflow: auto;
}
```

**2. The headings.**

```css
thead th {
  position: sticky;
  top: 0;
  background: #1f1f24;
}
```

They still scroll away. The given `overflow: hidden` on `table` was there for the round corners. It makes the table the nearest ancestor of that kind, and the table itself never scrolls. Take it off; `.box` has the round corners and cuts now.

**3. The background.** The dark colour stood on the row, but the row scrolls away. Only the cells stay, so they need the colour themselves.

**4. The line.** With `border-collapse: collapse` two neighbouring cells share one border, and the table draws it. It does not travel with a sticky cell. With separate borders each cell keeps its own:

```css
table {
  border-collapse: separate;
  border-spacing: 0;
}
```

`border-spacing: 0` takes away the small gaps that separate borders bring.

## Common mistakes

- **`overflow: hidden` left on the table.** `sticky` looks broken, although the rule for the cells is right.
- **Shared borders.** The yellow line is there at the start and gone after the first scroll.
- **Colour on the row only.** Names and headings are printed over each other.
- **`height: 336px`.** The staff table has two rows and a lot of white space.

## The whole solution

[[code-tabs]]
