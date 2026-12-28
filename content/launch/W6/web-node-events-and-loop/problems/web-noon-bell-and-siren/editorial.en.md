## The idea

Node's loop goes round through **phases**. Three matter here: **timers** (`setTimeout`), **poll** (a file has been read, its callback runs) and **check** (`setImmediate`). After every single callback, in any phase, Node first empties the waiting promises, however long their chain is.

Our code runs inside the callback of `readFile`, so we stand in poll. What comes next is fixed: all promises, then check, then a new round that starts with the timers. The place between "all checked" and "bell" is the check phase.

## Step by step

**1. Pick the high rivers.** Use `>=`, because a level at the red mark counts.

**2. One immediate for each siren.** All immediates that are waiting now run in the same check phase, in their order. Between two of them the promises are emptied, so the village's answer comes before the next siren:

```js
for (const { post } of high) setImmediate(() => desk.siren(post));
```

**3. The diary is a timer.** The bell was set first, with the same delay. Timers of equal delay run in the order they were set, so the diary follows the bell.

## Common mistakes

- **`queueMicrotask` or `then`.** Your work joins the promises while the chain is still growing, so a siren sounds before the last slip is checked.
- **`setTimeout(…, 0)` for the siren.** It stands behind the bell.
- **An immediate set from inside an immediate.** It waits for the next round, and the timers come first: the bell rings between two sirens.
- **Trusting this order everywhere.** In a program's top-level code, `setTimeout` 0 and `setImmediate` may come in either order. It is only certain after a callback such as `readFile`'s.

## The whole solution

[[code-tabs]]
