## The idea

An `EventEmitter` keeps a list of functions for each event name. `on` adds a function to the list, `emit` walks through the list and calls each one. The gauge need not know who listens, and a listener need not know who else does.

## Step by step

**1. `on`: every time.** The two listeners for `level` are called in the order in which they were added, so add the one that notes before the keeper.

**2. `once`: the first time only.** It takes the listener off the list and then calls it. No flag is needed, and each dam has its own list, so each dam has its own siren.

**3. `off`: take one away.** It looks for the same function you gave to `on`. So the keeper's function needs a name:

```js
const keeper = (metres) => { /* … */ };
dam.on("level", keeper);
dam.off("level", keeper);
```

Taking away what is no longer there does no harm.

**4. `emit`: call them now.** This is no message that arrives later. `emit` is a plain loop of calls and comes back when the last listener has returned. That is why every line stands between `[` and `]`, and why the gate room's line follows the siren's at once.

## Common mistakes

- **`off` with a new arrow.** Two arrows with the same text are two functions. Nothing is found, nothing is removed, and no error tells you.
- **`removeAllListeners("level")`.** The keeper goes, and so does the one who notes.
- **A flag at the top of the file.** All dams share it: the first siren makes the second dam silent.

## The whole solution

[[code-tabs]]
