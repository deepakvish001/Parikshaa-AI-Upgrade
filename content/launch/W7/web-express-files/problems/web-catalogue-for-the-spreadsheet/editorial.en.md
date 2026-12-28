## The idea

An answer goes out in two parts: first the status and the headers, then the body, piece by piece. **After the first piece the status cannot be changed.** So there are two kinds of failure. Before anything is sent, answer with a clean 500. After that, the only honest sign that is left is to cut the connection.

## Step by step

**1. One cell.** Quotes are needed only when the cell holds a comma, a `"` or a line break. `value ?? ""` empties `null` and what is missing; `value || ""` would also empty a price of `0`.

**2. Take the first book before you touch the answer.**

```js
const books = readBooks();
const first = await books.next();
```

A source that is broken from the start breaks here, while a 500 is still possible. Set the type only after this step: `res.json` keeps a type that is already there, and the error would go out as `text/csv`.

**3. Make lines one at a time.** An `async function*` makes the next line only when somebody asks for it. So nobody has to hold the whole catalogue.

**4. Send at the caller's pace.** `res.write` never refuses. When the caller is slow, it keeps the text in memory and returns `false`, and most code never looks. `pipeline` looks: it stops asking for lines until the answer has room again.

**5. Break honestly.** When the source throws on the way, `pipeline` destroys the answer. The last mark of the body is never sent, so a browser reports a failed download, and `fetch` throws.

## Common mistakes

- **`res.end()` in a `finally` or `catch`.** The buyer gets 200 and a neat file with half the books, and nobody ever learns of it.
- **`lines.join("\n")` at the end.** Fine with three books. With three lakh books and ten callers the server runs out of memory.
- **`await once(res, "drain")` alone.** It works, but if the caller goes away `drain` never comes and the function waits for ever. `pipeline` sees that too.

At work people often use a package such as `csv-stringify` for the cells. Two things to ask about then: Excel shows Hindi rightly only if the file begins with a byte order mark, and a cell that begins with `=` is run as a formula, which is a danger when strangers write the titles.

## The whole solution

[[code-tabs]]
