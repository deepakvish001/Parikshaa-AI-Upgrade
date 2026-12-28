## The idea

`setInterval` promises to call you **again and again**. It does not promise to be on time. In a sleeping phone or a hidden tab the calls come late or not at all. So never count the calls. Remember **when the break ends**, and at each call ask the clock how far away that is.

## Step by step

**1. Fix the end once.**

```js
endsAt = phoneNow() + BREAK_MS;
```

**2. Work out the rest each time.** If ten calls were lost, the eleventh is still right:

```js
const msLeft = Math.max(0, endsAt - phoneNow());
```

`Math.max` keeps the end at zero. After 160 seconds of a 150 second break, `endsAt - phoneNow()` is `-10000`, and nobody should see that.

**3. Write it as a clock.** `Math.ceil` makes 149.2 seconds `150`, so the board starts at `2:30` and says `0:00` only when it is really over. `padStart` gives `1:09`, not `1:9`:

```js
const seconds = Math.ceil(ms / 1000);
const rest = String(seconds % 60).padStart(2, "0");
```

**4. Look often.** We call `update` every 200 ms. A call every 1000 ms can come just before the second changes, and then a number stays too long. More calls cost nothing here, because a call changes nothing but the text.

**5. One variable says if a break is on.** `timer` is `null` when no break runs. A press during a break returns at once. At zero we stop the interval **and** set `timer = null`, so that the next press works.

## Common mistakes

- **`left = left - 1` in each call.** It looks perfect on your desk. After a sleep of 40 seconds the board is 40 seconds behind.
- **Stopping only at exactly zero.** A phone that wakes up late jumps over zero, and the board says `-1:-10`.
- **Starting over on a second press.** An impatient captain would get a longer break with each tap.
- **Clearing the interval but not the variable.** `timer` still holds the old number, so the page thinks a break is running and the second break never starts.

## The whole solution

[[code-tabs]]
