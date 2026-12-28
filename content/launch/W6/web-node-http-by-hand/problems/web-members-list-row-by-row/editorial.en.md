## The idea

An answer need not be ready before it begins. After the head, the body may go out in as many pieces as you like, and only the end closes it. So the server never has to hold the whole register, only the few rows that are on their way. For this to be true, **reading must wait for sending**.

## Step by step

**1. The pieces.** A JSON list is a `[`, rows with commas between them, and a `]`. A generator can say just that:

```js
yield "[";
let before = "";
for await (const row of rows) {
  yield before + JSON.stringify(row);
  before = ",\n";
}
yield "]\n";
```

The comma stands **before** each row but the first. While reading you never know whether a row is the last one, but you always know whether it is the first. With no rows at all, `[` and `]` still make a right list.

**2. The waiting.** `pipeline(Readable.from(asJson(readRows())), res)` asks the generator for a piece only when `res` has room. A generator that is not asked stands still at its `yield`, so the register stands still too. In our run fewer than 10 of the 3000 rows were waiting at any moment.

**3. The length.** We send no `content-length`, since nobody knows it yet. Node then uses `transfer-encoding: chunked`: every piece goes out with its own length before it, and the caller's program puts them together.

**The same by hand:** `res.write` answers `false` when enough is waiting. Then `await once(res, "drain")` before the next row. That is right too, but if the caller hangs up, `drain` never comes and the function waits for ever. `pipeline` notices it and stops the register.

## Common mistakes

- **`res.write` in a loop, its answer not looked at.** It looks like sending in pieces. But the rows that the line cannot take are kept in memory, all of them.
- **`before` outside the function.** The first caller is served well, and the second one's list begins with a comma.
- **A small list with `JSON.stringify` at once** is no mistake. This way is for answers that can grow without limit.

## The whole solution

[[code-tabs]]
