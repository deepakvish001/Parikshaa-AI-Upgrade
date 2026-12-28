## The idea

A table already says what each row is. `thead` holds the headings, `tbody` holds the data, `tfoot` holds the total. So the CSS does not need to know row numbers of the whole table. It asks for **every second row inside `tbody`**, and the headings and the total are never touched.

## Step by step

**1. Colour every second data row.**

```css
tbody tr:nth-child(odd) {
  background: #e5ebfb;
}
```

`:nth-child` counts the children of one parent. The parent here is `tbody`, so the count begins at the first data row, in each table again. `odd` means 1, 3, 5 and so on. A new row next week takes the right colour by itself.

**2. Put the numbers on the right.**

```css
.num {
  text-align: right;
}
```

We read a number from its last figure: ones, tens, hundreds. When every number ends at the same place and has the same count of decimals, ones stand under ones. A long number is then seen at once. The heading has the class too, so it stands above its numbers.

**3. Make all figures equally wide.** In many fonts a 1 is narrower than an 8, so `112.5` and `980.0` do not line up in the middle. `font-variant-numeric: tabular-nums` asks the font for its figures of one width. If a font has only one kind, nothing breaks.

## Common mistakes

- **`tr:nth-child(odd)` without `tbody`.** The heading row is the first child of `thead`, and the total is the first child of `tfoot`. Both count as odd. Here the white headings land on a pale colour and cannot be read.
- **Columns by their place.** `td:nth-child(n + 3)` is right for the stock table. In the second table the numbers are in columns 2 and 4, and the clerk's name goes to the right.
- **Only `td.num`.** The headings stay on the left, away from their numbers.
- **Stopping at `text-align`.** With some fonts the figures still do not stand below each other.

## The whole solution

[[code-tabs]]
