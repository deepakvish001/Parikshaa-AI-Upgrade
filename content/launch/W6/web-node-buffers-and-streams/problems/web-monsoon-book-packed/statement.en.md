The hill posts write their rain in inches. The head office wants millimetres, in a small packed file. The book is long, so it flows through, never whole in memory. **Finish `InMillimetres` and `pack` in `book.js`.**

**`InMillimetres`** is a Transform stream. Bytes of the book go in, the new lines come out.

- `toMillimetres(line)` in `rain.js` is given. It wants **one whole line** without its end, and gives the new line, or `null` for a cancelled day, which is left out.
- Empty lines are left out too. Every line that comes out ends in `\n`.
- The pieces that come in are cut anywhere, even inside a letter: some names are in Hindi.
- The last line may have no `\n`. It counts all the same.

**`pack(source, target)`** sends the stream `source` through `InMillimetres`, packs it with gzip and writes the file `target`. Its promise is fulfilled when the file is complete. If a stream on the way fails, it is rejected with that stream's error.

**Example.** `node main.js lines book.txt` shows what `InMillimetres` gives, from pieces of 16 bytes (a last number changes that):

```
2026-07-14 Devgaon 31.8
2026-07-14 Tapoli 10.2
2026-07-15 Tapoli 50.8
```

`node main.js pack book.txt` packs these lines into `book.gz`, opens it at once and prints `book.gz: gzip, 3 lines`, then the lines.
