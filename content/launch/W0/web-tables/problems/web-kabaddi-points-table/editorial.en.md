## The idea

One number here needs three names: `68` is *Konkan Kites, Points, Tackle*. The team stands at the left. The other two stand above, one over the other, so the head needs two rows. The upper row names groups, the lower row names single columns.

The table is still a plain grid of seven columns. A cell may cover several places of that grid, and then nobody else stands there. The starter did the opposite: it wrote an empty cell for each covered place.

## Step by step

**1. Draw the grid.** Seven columns, two rows. Write the words where they belong: `Team` over two rows, `Matches` over three columns, `Points` over three.

**2. The first row.** Three cells fill it:

```html
<th scope="col" rowspan="2">Team</th>
<th scope="colgroup" colspan="3">Matches</th>
<th scope="colgroup" colspan="3">Points</th>
```

Count: 1 + 3 + 3 is 7.

**3. The second row.** `Team` reaches down and already holds the first place. So this row starts with `Played` and has six cells: 1 + 6 is 7 again.

**4. What each header looks at.** `scope="col"` names one column. `scope="colgroup"` names all the columns of its group. The `<colgroup>` lines mark those groups; without them, "group" has no meaning for the browser.

**5. Teams and caption.** Each team is a `<th scope="row">`. The caption comes first inside `<table>`, before the `<colgroup>` lines.

## Common mistakes

- **No `rowspan` on `Team`.** The second row then slides one place to the left. `Played` stands over the team names, and `Total` over the tackles. All the words are there, and each one is wrong.
- **An empty cell under `Team`.** It looks much the same, but it is a header without a name.
- **`scope="col"` on a group.** It says that `Matches` belongs to one column only. `Won` and `Lost` can lose their group.
- **Removing a cell and forgetting the span.** Add up each row again after every change.

## The whole solution

[[code-tabs]]
