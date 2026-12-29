**Write `script.js`** so that the time left of the drinks break is right, even after the phone has slept and the scripts stood still.

The read-only `clock.js` gives `BREAK_MS` (2 minutes 25 seconds, in milliseconds) and `phoneNow()`, the phone's clock in milliseconds, right also after a sleep. Use `phoneNow()`, not `Date.now()`.

- **Start the break** (`#start`): `#call` says `Drinks break`, and `#left` counts down from `2:25`. Write minutes, a colon and two digits for seconds: `1:09`. A part of a second counts as a whole one.
- `#left` is right within a second at all times, also after **Phone sleeps for 40 seconds** has moved the clock on.
- **Start the break** during a break changes nothing.
- **When the time is over**, `#left` says `0:00` and `#call` says `Play!`. It stays so, never below zero, even if the phone woke long after.
- After that, **Start the break** begins a new, full break.

**Example.** One second after the start, `#left` says `2:24`. The phone sleeps for 40 seconds. Now `#left` says `1:44`.
