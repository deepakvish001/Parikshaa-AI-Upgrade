A gauge below the dam notes the river every 20 seconds. After the rains the engineers want to know the longest time without one good day. **Write `longestRed(file)` in `red-days.js`.** It gives a promise of `{ days, from }`: the length of the longest run of red days, and its first day as text.

**The log**

- `day 2026-07-01` begins a day. The days are in order, none is left out.
- Every other line is a reading in centimetres against the red mark: `-40` is below it, `3` is above. `0` is exactly at the mark.
- Lines end in `\n` or `\r\n`, the last one perhaps in nothing. Some may be empty.

**The rules**

- A day is red if at least one of its readings is **above** the mark. A day without readings is not red.
- Of two equal runs the earlier one counts.
- No red day at all: `{ days: 0, from: null }`.

**The size.** The program has 32 MB of memory for its values. `year.txt`, written by `main.js` when you ask for it, has a million and a half lines. Together they do not fit in there.

**Example.** `node main.js july.txt` prints

```
longest red run: 2, from 2026-07-03
```
