The village elders told their stories on tape. A given program, `copy-tapes.js`, copies them to the library's new computer. **Finish `report.js`**: it starts `copy-tapes.js` once, reads what it writes, and at the end says whose voices are on the shelf. `copy-tapes.js` and its `box.json` are read-only.

`copy-tapes.js` writes a line on standard output for each tape: `copied` or `skipped`, the tape's number, and whose voice it is.

```
copied 1 Imran Qureshi
skipped 5 Mira Devi
```

When all of it has come, **`node report.js`** prints one line for each voice, in the order in which they first came:

```
Imran Qureshi: 3 copied, 0 skipped
Mira Devi: 1 copied, 1 skipped
Saroj Yadav: 2 copied, 0 skipped
```

- A big box gives **over 1 MB** of lines. They come in pieces that may end anywhere, also inside a letter: many names are written in Hindi letters.
- The last line has no line end. It counts too.
- A helper may write the last lines when `copy-tapes.js` itself has ended already. They count too.
- What `copy-tapes.js` writes on standard error, such as `tape 5 is blank`, goes to the standard error of `report.js`, and never into the report.

**How it ended.** The report of what came is printed in every case.

| `copy-tapes.js` | Exit code of `report.js` | One more line on standard error |
|---|---|---|
| ended with 0 | 0 | none |
| ended with another code, say 4 | the same, 4 | `copy-tapes ended with 4` |
| was killed by a signal, say SIGKILL | 1 | `copy-tapes was killed by SIGKILL` |
