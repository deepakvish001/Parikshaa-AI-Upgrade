## The idea

An answer has a point of no return. The status and the headers leave with the first piece of the body. **Before** that point an error can still become a clean `500`. **After** it the caller has already read `200`, and there is one honest thing left: do not finish.

A caller can see that. Express sends a body of unknown length in chunks, and a small end mark closes the last one. When the connection is cut, the mark is missing, and a browser says that the download failed.

## Step by step

**1. Wait for the first line.**

```js
const first = await sheet.next();
res.type("text/csv");
res.write(first.value);
```

`openSheet` is an async generator, so `next()` gives one line. If it throws, nothing was sent, and Express 5 brings the error to our handler. The type is set after it, and that matters too: `res.json` keeps a type that is there already, so the error would go out as `text/csv`.

**2. The rest with `pipeline`.** It ties the sheet and the answer together:

| What happens | What `pipeline` does |
|---|---|
| the sheet fails | destroys the answer, which cuts the connection |
| the caller hangs up | ends the loop over the sheet, so its `finally` runs |
| the caller reads slowly | asks for no new line until there is room |

In the first two cases its promise is rejected, and the error comes to our handler.

**3. The handler asks first.** With `res.headersSent` true, only `res.destroy()` is left. `next(err)` is as good: Express's own handler sees the same flag, writes the error to the log and cuts the connection.

**4. A caller who left is no fault.** `pipeline` reports this as `ERR_STREAM_PREMATURE_CLOSE`. Nobody is there to answer, so the handler returns.

## Common mistakes

- **`pipeline` for everything.** When the first line fails it destroys the answer too, and the `500` can no longer be sent.
- **`catch`, then `res.end()`.** The end mark is written, and half a sheet passes for a whole one. This is the worst case, because nobody notices.
- **`Readable.from(sheet).pipe(res)`.** `pipe` does not close its source when the answer is closed. Each impatient caller leaves one open sheet behind.
- **A loop that only writes.** Writing to an answer that nobody receives raises no error here, so the loop would read all 600 lines. Look at `res.destroyed`.
- **Collecting first.** It makes errors easy, and one large sheet fills the memory.

At work a long export often goes to a file first, and the caller gets a link once it is whole.

## The whole solution

[[code-tabs]]
