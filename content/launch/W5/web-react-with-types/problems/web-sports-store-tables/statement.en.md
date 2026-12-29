**Write `ListTable` in `list-table.tsx` for rows of any type.** A school sports store lists things lent, and players, and its table knows only loans. The other files are fixed.

**Props**

- `caption`, `rows`, and `rowKey(row)`: a text or a number.
- `columns`: each has a `head` and either `field`, a real key of the row, or `show(row)` for anything a page can show. Never both.
- `onChoose(row)`, optional.
- `empty`: the text in place of a table with no rows.

**The table**

- Keep the `div` around it: at 375 px the page must not scroll sideways.
- It has a `caption`. Column heads are `th` with `scope="col"`, the first cell of each row `th` with `scope="row"`.
- A field holds a text, a number or `null`, shown as `–`.
- With `onChoose`, the first cell's content is in a button that hands over the row; without it, no button.

**Sorting.** A `field` column's head is a button. It sorts ascending, at the next press descending. That `th` alone has `aria-sort`: `ascending` or `descending`. Numbers sort as numbers, texts by alphabet, capitals or not. `null` is always last. Equal rows keep the order of `rows`.

A row keeps its ticks when it moves.

`uses.tsx` holds uses that must be right and uses that must be refused; both count. Submit does not pass with a type error, nor with `any`, `as` or `@ts-` notes in `list-table.tsx`.

**Example.** `Count` puts 9 bats before 10 footballs. `Average` starts with Tenzin Dorje, `0`.
