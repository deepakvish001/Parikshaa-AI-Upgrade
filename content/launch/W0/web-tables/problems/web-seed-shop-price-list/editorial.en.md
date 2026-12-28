## The idea

We read words from the left, so names need a straight left edge. We compare numbers by their size, and size lives at the other end: units under units, tens under tens. That happens only when a column has a straight **right** edge and each number has the same count of digits after the point.

## Step by step

**1. Say the unit once.** The header `Price (₹)` speaks for the whole column. The cells become lighter, and the last thing in each cell is a digit, not a letter.

**2. Make the decimals equal.** `40.5` and `112.25` have their points in different places when the right edges meet. `40.50` cures it. The value is the same.

**3. Mark the column.** HTML has no element for "this column is numbers", so each cell carries the class:

```html
<tr>
  <th>Bottle gourd</th>
  <td class="num">10</td>
  <td class="num">112.25</td>
  <td class="num">8</td>
</tr>
```

The header gets it too: `<th class="num">Price (₹)</th>`. A header at the left and its numbers at the right look like two different columns.

**4. What the class does.** It sets `text-align: right` and `tabular-nums`, which makes each digit equally wide, so `1` takes as much room as `8` in fonts that support it.

## Common mistakes

- **The class on the cells only.** The numbers move and leave their header behind.
- **The class on everything.** Names with a ragged left edge are slow to scan.
- **Leaving `g` in the cells.** The right edge is then made of letters.

## The whole solution

[[code-tabs]]
