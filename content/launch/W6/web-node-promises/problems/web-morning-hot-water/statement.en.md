Four geysers heat the morning water of Sarayu hostel, and one hot geyser is enough. The program tries them one after another. **Write `firstReady(names, ms)` in `water.js`:** start all geysers at the same time, take the first one that is ready, and stop the rest.

`heat(name, { signal })` starts a geyser. Its promise gives the name when the water is hot, and rejects when the geyser is broken or was stopped. You stop it with an `AbortController`:

```js
const controller = new AbortController();
const { signal } = controller;

heat("A", { signal });
heat("B", { signal });

controller.abort(); // both go off, and signal.aborted is now true
```

The number is `ms`, the longest time to wait:

```
node morning.js 300
```

```
Hot water from B
A: off
B: ready
C: broken
D: off
```

```
node morning.js 120
```

```
No hot water: Nothing ready in 120 ms
A: off
B: off
C: broken
D: off
```

`geyser.js` writes the last four lines when the program ends.

**The rules**

- `firstReady` gives the name of the first geyser that is **ready**. A broken one does not count, even if it breaks first.
- Then every geyser that is still on goes off.
- If none is ready within `ms`, all that are still on go off, and `firstReady` throws an error with the `message` `Nothing ready in 120 ms` (with the real number).
- If every geyser breaks before that, the `message` is `All are broken`.
