## The idea

The table does not care what a loan or a player is. It passes rows along: to `rowKey`, to `show`, to `onChoose`. So the row's type becomes a gap, `Row`, that each use fills in. TypeScript reads it from `rows`, and from then on every column and every function must fit that row.

## Step by step

**1. Say what a column may be.**

```tsx
export type Column<Row> =
  | { head: string; field: keyof Row; show?: never }
  | { head: string; show: (row: Row) => ReactNode; field?: never };
```

`keyof Row` is the list of the row's real keys, so `thign` is refused. Why `never`? Without it, an object with both would fit: TypeScript lets it take fields from either side. `show?: never` says that this field may not be there.

**2. Let the props share one `Row`.** `rows: readonly Row[]`, `rowKey: (row: Row) => Key`, `onChoose?: (row: Row) => void`. No use has to write the type.

**3. Read a field without knowing it.** `row[column.field]` can be of any type, so ask at run time. `null` becomes `–`, all else `String(value)`. A `0` stays `0`, because we ask for `null` and not for "empty".

**4. Sort a copy, with `null` apart.**

```tsx
if (x === null || y === null) return Number(x === null) - Number(y === null);
return sign * compare(x, y);
```

`sign` turns only the second line, so `null` stays last both ways. Equal rows give 0, and `sort` leaves them in order.

**5. Keep the sort, not the rows.** The state holds the field and the direction. The sorted rows are worked out at every draw, so a new house shows at once.

## Common mistakes

- **`rows: readonly any[]`.** The page works, but a misspelt field and an `onChoose` that reads a wrong one pass too.
- **`key={index}`.** The rows move and the ticks stay where they were.
- **Turning the whole answer.** Then `null` comes first when descending.
- **Sorted rows in state.** They are the rows of the first draw; the filter changes nothing.

## The whole solution

[[code-tabs]]
