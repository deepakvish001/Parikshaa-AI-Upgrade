A dam's gate takes one keeper at a time, yet tonight two read the same order and both turn the wheel. **Mend `workAtGate(gate, keeper, work)` in `gates.js`** so that this cannot happen.

**The gate is free:** the keeper has it from the moment of the call. Then

1. `await write("Asha takes east")` writes to the logbook (`logbook.js`, 20 ms);
2. `work()`, an async function, is called, and its answer given back;
3. the gate is free again.

**Somebody has the gate:** `workAtGate` fails at once with an `Error` whose message is `east is with Asha`. This keeper does not wait, write or work. The gate stays with its holder, however many are refused.

**Something goes wrong:** if `work()` or the logbook fails, the caller gets that same error, and the gate is free again. If the logbook fails, `work` is not called.

Different gates do not wait for each other: `east` and `west` can be worked at the same time.

In the file, orders on one line come at the same moment; the next line waits for them all. `node main.js orders.txt` prints:

```
Bhim: east is with Asha
logbook: Asha takes east
Asha begins at east
Asha: east is oiled
logbook: Bhim takes east
Bhim begins at east
Bhim: east is oiled
the day is over
```
