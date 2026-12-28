At a local match, the scorer's phone shows how much of the drinks break is left. But the phone sleeps in a pocket, and then the page's scripts stand still. **Write `script.js`** so that the time left is right all the same.

The read-only `clock.js` gives you `BREAK_MS` (the break, 2 minutes 25 seconds, in milliseconds) and `phoneNow()`, the phone's own clock in milliseconds, which is right also after a sleep. Use `phoneNow()`, not `Date.now()`.

- **Start the break** (`#start`): `#call` says `Drinks break`, and `#left` counts down from `2:25`. Write minutes, a colon and always two digits for the seconds: `1:09`. A part of a second counts as a whole one.
- `#left` is right within a second at all times, also after the button **Phone sleeps for 40 seconds** has moved the clock on.
- **Start the break** during a break changes nothing: the same break goes on.
- **When the time is over**, `#left` says `0:00` and `#call` says `Play!`. It stays so, and never goes below zero, even if the phone woke up long after the end.
- After that, **Start the break** begins a new, full break.

**Example.** One second after the start, `#left` says `2:24`. The phone sleeps for 40 seconds. Now `#left` says `1:44`.
