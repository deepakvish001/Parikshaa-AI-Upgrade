Before cooking, Raju asks each block of Sarayu hostel how many plates it needs. The program rings one block, waits, and only then rings the next. **Change `count.js` so that it rings all blocks at the same time.**

```
node count.js
```

```
A: 48
B: 36
C: no answer
D: 51
Total: 135
```

When the program ends, `phone.js` also writes to standard error how many calls were open together. With four blocks it must be:

```
Most calls open at once: 4
```

**What `phone.js` gives you:** `blocks`, the list of names, and `askPlates(block)`, a promise of the number of plates. If nobody answers, the promise rejects.

**The rules**

- One line for each block, in the order of `blocks`, whoever answers first.
- A block that does not answer gets `no answer`, and the others keep their numbers. It may give up last, or long before the others have answered.
- `0` is an answer: `B: 0`.
- `Total` comes last and adds up the blocks that answered. If none did, it is `0`.

**Two tools for a list of promises**

| Call | What `await` gives |
|---|---|
| `Promise.all(list)` | All the values, in the order of the list. If one promise rejects, it throws that error |
| `Promise.allSettled(list)` | One object for each: `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` |

Only `count.js` is yours. `blocks.json` changes every evening.
