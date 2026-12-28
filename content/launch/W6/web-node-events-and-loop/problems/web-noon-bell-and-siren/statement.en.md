At noon the weather post reads a file of river slips. The clerk has them checked, and the noon bell is already set. **Write `handleSlips(slips, desk)` in `siren.js`** so that everything sounds in the right order.

`slips` is a list of `{ post, level, red }`. A river is **high** when its `level` is at or above `red`. `desk` has two functions:

| | |
|---|---|
| `desk.siren(post)` | Sounds the siren. It returns a promise that is kept when the village has answered |
| `desk.diary(count)` | Notes how many sirens there were |

**The order for each file**

1. `handleSlips` returns without a sound.
2. **All** slips are checked. `main.js` has promised this work before it calls you. It is a chain that grows with the number of slips.
3. The siren sounds once for each high river, in the order of the slips. Each waits for the answer to the one before.
4. The bell. `main.js` set it with `setTimeout(…, 0)` before it called you. **No siren and no answer may come after it.**
5. `desk.diary` is called once, also for 0 sirens. An empty file has no slips.

`main.js` may read several files, one after another. Each has its own count.

`node main.js monday.txt` prints:

```
slips handed over
checked: Rampur
checked: Kalsi
checked: Tilwara
siren: Rampur
answer: Rampur
siren: Tilwara
answer: Tilwara
bell
diary: 2
```
