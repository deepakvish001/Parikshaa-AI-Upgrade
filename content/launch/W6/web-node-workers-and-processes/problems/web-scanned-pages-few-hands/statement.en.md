The library scans its old account books. `countLines(dots)` in `reader.js` counts the lines on one page, which is slow. A few workers, the library's hands, shall share the work. **Write `readPages(pages)` in `pool.js`.** All else is read-only; `node scan.js` scans the pages of `order.json`, calls `readPages` and prints a report.

`pages` is a list of `{ name, dots }`; `dots` is a `Uint8Array` with its own `ArrayBuffer`. `readPages` returns a promise of a list, **in the order of the pages**: `{ name, lines }`, or `{ name, error }` with the message of what was thrown.

**The hands**

- `hireHand()` from `hands.js` starts a worker and returns it. Send it `dots`, and it sends back the number of lines.
- **3 hands** work at once, never more; with fewer pages, one for each. A free hand takes the next page.
- The dots are **handed over, not copied**: afterwards `dots.byteLength` is 0 on our side.
- On a torn page the worker throws and **ends with that error**. The page gets its `error`, all others are read, and while pages wait, a new hand takes its place.
- When the promise is resolved, no hand is left.

**A small order:** if all pages together have fewer than **100,000 bytes**, hire nobody. Call `countLines` yourself, with the same results.

```
page-1: 90 lines
page-2: the page is torn
Hands hired: 2
Hands at once: 2
Hands still here: 0
Pages handed over: 2
```
