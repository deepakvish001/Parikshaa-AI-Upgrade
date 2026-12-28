## The idea

The pad and the scoreboard need not know each other. The pad says what happened, with an event of its own, and whoever is interested listens further up. Then the work is to keep the right listeners at the right time: one for ever, one for a single call, one that comes and goes.

## Step by step

**1. Send an event of your own.** `detail` carries the facts. An own event stays where it was sent unless you ask for `bubbles`:

```js
pad.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
```

`runs` must be a number. The text `"4"` would be glued to the score: `04/0`.

**2. A listener for one call.** `{ once: true }` removes the listener after its first event:

```js
match.addEventListener("twenty-up", playDhol, { once: true });
```

Do this at the start and at each new innings. If the last innings never reached 20, the listener is still there. Adding the same function again changes nothing, so the dhol does not play twice.

**3. A listener that goes.** `removeEventListener` needs the same event name and the very same function. `sayBall` has a name, so both lines can point to it.

**4. Where is the focus?** A button that becomes `disabled` cannot keep it. So enable the other side first, then call `focus()`.

**5. One Tab stop.** The button that gets the focus has `tabIndex` 0, all others -1. The arrows only move the focus; `focusin` does the rest.

## Common mistakes

- **No `bubbles: true`.** The event ends at the pad, and the board stays at `0/0`.
- **`(event) => sayBall(event)` in both places.** These are two different functions, so nothing is removed. After on, off, on, each ball gives two lines.
- **`once` at the start only.** The dhol plays in the first innings and never again.
- **Only `disabled`, no `focus()`.** After ball 8 the keyboard user has to search for `New innings`.

## The whole solution

[[code-tabs]]
