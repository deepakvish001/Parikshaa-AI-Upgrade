## The idea

A table is a grid, and here it is four columns wide. A cell may take more than one place in that grid: `rowspan` stretches it down, `colspan` stretches it to the right. The places it takes are gone, so no other cell is written for them. The whole job is counting: in every row, the places must add up to four.

## Step by step

**1. Monday.** The date covers two rows, so the second row starts with the session:

```html
<tr>
  <th scope="row" rowspan="2">Mon 9 March</th>
  <th scope="row">Morning</th>
  <td>Physics</td>
  <td>Maths</td>
</tr>
<tr>
  <th scope="row">Afternoon</th>
  <td>Hindi</td>
  <td>Biology</td>
</tr>
```

Count the second row: 1 place from the date above, then 3 cells. That is 4.

**2. Tuesday.** The date takes 3 rows. The middle one is 1 from above, 1 session, and `No exam` with `colspan="2"`. Again 4.

**3. Wednesday.** The date, then one cell with `colspan="3"`. 1 + 3 is 4.

**4. Headers.** `scope="row"` on a date with `rowspan` holds for every row it covers. So `Drawing` belongs to Tuesday, Evening and Hall 2, though the date is written two rows higher.

## Common mistakes

- **An empty cell under the date.** The place is already taken, so the empty cell pushes the row one column to the right.
- **A `rowspan` that is too small.** The next row slides under the dates.
- **A `colspan` that is too large.** The browser quietly adds a fifth column; one that is too small leaves a hole.

## The whole solution

[[code-tabs]]
