The library scans its old account books. `countLines(dots)` in `reader.js` counts the lines of writing on one page, and that is slow work. A few workers, the library's hands, shall share it. **Write `readPages(pages)` in `pool.js`.** All else is read-only; `node scan.js` scans the pages of `order.json`, calls `readPages` and prints the report.

`pages` is a list of `{ name, dots }`, where `dots` is a `Uint8Array` with its own `ArrayBuffer`. `readPages` returns a promise of a list, one result for each page, **in the order of the pages**: `{ name, lines }`, or `{ name, error }` with the message of what was thrown.

**The hands**

- `hireHand()` from `hands.js` starts a worker and returns it. Send it the `dots`, and it sends back the number of lines. Then it is free for the next page.
- With 3 pages or more, **3 hands** work at once, never more. With fewer pages there is one hand for each. A free hand takes the next page; do not hire a new one for that.
- The dots are **handed over, not copied**: afterwards `dots.byteLength` is 0 on our side.
- On a torn page the worker throws, and **it ends with that error**. This page gets its `error`, all others are still read. While pages are waiting, a new hand takes the place of the lost one.
- When the promise is resolved, no hand is left.

**A small order:** if all pages together have fewer than **100,000 bytes**, hire nobody. Call `countLines` yourself, with the same results, torn pages too.

```
page-1: 90 lines
page-2: the page is torn
Hands hired: 2
Hands at once: 2
Hands still here: 0
Pages handed over: 2
```
