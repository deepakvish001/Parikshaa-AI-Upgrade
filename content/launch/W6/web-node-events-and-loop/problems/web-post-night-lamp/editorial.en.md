## The idea

A timer you have set belongs to you until you clear it. And Node ends a program when nothing is left to wait for: every waiting timer is something to wait for. So a forgotten timer does two kinds of harm. It acts when nobody expects it, and it keeps the program alive.

## Step by step

**1. Two timers for a lamp.** `setInterval` blinks again and again, `setTimeout` puts the lamp out once. Keep what both return, inside `createLamp`, so that each lamp has its own pair.

**2. `stop` clears both.**

```js
clearInterval(blinking);
clearTimeout(goingOut);
```

Clearing a timer that is over, or was never set, does nothing. That is why `stop` may come twice.

**3. `start` calls `stop` first.** The old interval and the old "going out" are gone before new ones are set.

**4. The heartbeat with `unref()`.** In Node `setInterval` returns an object. Its `unref()` tells the loop: call me while you run, but do not run because of me. When the last real work is done, the program ends.

## Common mistakes

- **Setting a new interval over the old one.** The variable now holds the new timer; the old one still blinks and nobody can reach it.
- **Forgetting the timeout in `stop`.** After `start(60)`, `stop()`, `start()`, the first timeout puts out a light it knows nothing of.
- **`process.exit()` to get rid of the heartbeat.** It also cuts off work that is still going on.

## The whole solution

[[code-tabs]]
