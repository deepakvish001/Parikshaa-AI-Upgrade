The book market hands out its whole catalogue as a CSV file. The first version trips over a comma and reads all the books before it sends one. **Write `spreadsheet.js` anew:** its default export answers `GET /catalogue.csv`.

All else is given and read-only. `readBooks()` in `catalogue.js` gives the books one by one (`for await`), and may break at any moment.

**The file**, sent as `text/csv`:

- First the line `id,title,author,price,note`, then one line for each book, in the order they come. **Every** line ends with `\r\n`, the last one too. Without books there is only the first line.
- A cell with a comma, a `"` or a line break (`\r` or `\n`) stands in double quotes, and each `"` in it is written twice. No other cell gets quotes.
- `null` or a missing value is an empty cell. `0` is `0`.

For example, book 2 of `books.json` becomes

```text
2,"Physics, part 1","D. ""Dev"" Rao",85,
```

**When the reading breaks**

| It breaks | The caller gets |
|---|---|
| before the first book | `500` and `{"error": "The catalogue cannot be read"}` as JSON |
| later | a cut connection: the answer must never end as if it were whole |

The server goes on after both. `GET /try` shows what a caller of your route saw; `whole` is `false` after a cut.

**Slow callers.** The catalogue can be longer than the memory. When a caller stops taking, stop reading books until it goes on. `GET /slow` is such a caller: `allTaken` must be `false` for a long catalogue.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.
