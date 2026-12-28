A dam's gate may be worked by one keeper at a time. In the evening two keepers read the same order, and both turn the wheel. **Mend `workAtGate(gate, keeper, work)` in `gates.js`** so that this cannot happen.

**The gate is free:** the keeper has it from the moment of the call. Then

1. `await write("Asha takes east")` puts the line into the logbook (given in `logbook.js`, it takes 20 ms);
2. `work()` is called. It is async, and `workAtGate` gives its answer back;
3. the gate is free again.

**Somebody has the gate:** `workAtGate` fails at once with an `Error` whose message is `east is with Asha`. This keeper does not wait, writes nothing in the logbook and does no work. The gate stays with the one who has it, however many others are refused.

**Something goes wrong:** if `work()` or the logbook fails, the caller gets that same error, and the gate is free again. If the logbook fails, `work` is not called.

Different gates have nothing to do with each other: two keepers can work at `east` and `west` at the same time.

In an orders file, orders on one line come at the same moment. The next line begins when all of them are over. `node main.js orders.txt` prints:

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
