## What I saw

I made the lists as short as they go. One good row: an answer. One row for "Rhododendron": the wheel. One row on `31/10/2026`: the connection broke, and the log ended with `RangeError: Invalid time value`.

So there are two faults, and each needs only one row.

## The wheel

A request that never ends has a way through the code that never sends an answer. Where is the answer sent? In `lists.js`, by `next()`, when `done` has reached `rows.length`. So I followed each way a row can go and asked: does it count itself?

```js
if (found === undefined) {
  refused.push({ row, why: "No such room" });
  return;
}
```

This one does not. A few lines above, the other refusals end with `return next()`. One row is left uncounted, `done` stops one short, and the answer never goes out. An **empty** list has the same end by another road: no row, so nobody ever calls `next`.

## The site that went away

`daysAfter("31/10/2026", 2)` makes a date that is none, and `toISOString` throws. In most routes Express would catch that and answer `500`. Here the line stands inside the function given to `findRoom`, and that is called 20 ms later, by a timer. The route has ended long ago. Nobody stands around the call any more, so the error reaches the top and Node stops the process, for everyone.

## The repair

Counting by hand is what went wrong, so I took it out. `findRoom` is wrapped in a promise, each row becomes one function that **returns** its result, and `Promise.all` does the counting:

```js
const answers = await Promise.all(rows.map((entry) => addRow(agent, entry)));
```

Now a row cannot be forgotten, an empty list is done at once, and an error comes back to the route. The date is looked at before it is used: right shape, and the same day after a round trip, since JavaScript turns 30 February into 2 March without a word.

## Why the short repairs fall short

- **`try` around the loop** has ended when the timer calls. It catches nothing.
- **`process.on("uncaughtException")`** keeps the server up, and that request then hangs for ever.
- **Refusing the whole list** for one bad row loses the good guests.
- **`next()` in the one missing place** is right, but the empty list still waits.

## Seeing it sooner

When answers are counted by hand, look at every `return` before the count. And send each new route three lists: an empty one, one with a bad first row, one with a bad last row.

## The whole solution

[[code-tabs]]
