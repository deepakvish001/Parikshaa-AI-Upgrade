## The idea

A long-lived emitter keeps every listener it was ever given, until someone takes it away. So whoever adds a listener must also be able to remove **exactly that one**. And one event is special: when `"error"` is emitted and nobody listens, `emit` throws the error, and the program ends.

## Step by step

**1. Give each listener a name.** `off` looks for the same function, not for one with the same text. Two arrows written alike are two functions, so keep the one you added:

```js
const showLevel = (metres) => print(`${name}: ${metres} m`);
feed.on("level", showLevel);
```

**2. Close from inside.** The function you return still sees `showLevel` and `showGate`, because it was made in the same call. Each screen has its own pair, so closing one cannot touch another. Taking away a listener that is already gone does nothing, so a second close is safe.

**3. Hear the error in one place.** The feed can fail while no screen is open. Its `"error"` listener belongs to the feed's whole life, so `watchFeed` adds it once.

## Common mistakes

- **`off` with a new arrow.** Nothing is removed and nothing complains. Closed screens go on printing, and the memory they hold is never freed.
- **`setMaxListeners(0)`.** Past ten listeners for one event Node warns of a possible leak. This call silences the warning, and the listeners still pile up.
- **`removeAllListeners`.** It also takes away the listeners of other screens and of the record book.
- **An error listener for each screen.** Two screens tell one error twice, and with none open the program dies.

## The whole solution

[[code-tabs]]
