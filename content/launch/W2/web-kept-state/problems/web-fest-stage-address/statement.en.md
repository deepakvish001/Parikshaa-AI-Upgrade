Friends send each other links to the fest programme, and everyone lands on day 1. **Write `script.js`** so that the address remembers which day and which stage is open.

The read-only `showProgramme(day, stage)` draws the programme, for example `showProgramme("2", "lawn")`. The days are `1`, `2`, `3`, the stages `lawn`, `hall`, `steps`.

- **The buttons** (`data-day`, `data-stage`) each change their own part and keep the other. The hash is then written in full, day first: `#day=2&stage=hall`. Every change adds one step to the history.
- **Pressing what is already shown** changes nothing and adds no step, on the first visit too.
- **Whenever the hash changes**, by a button, a link, Back or Forward, the programme shown is the one in the hash.
- **When the page opens** with a hash, that programme is shown. The two parts may come in either order. A missing or unknown day counts as `1`, a missing or unknown stage as `lawn`; the other part is kept. Opening the page does not change the address.

The bar at the top is read-only: it shows the hash, and its buttons go back and forward.

**Example.** Press Day 2, then Hall: the hash is `#day=2&stage=hall`. Back shows day 2 on the lawn, Back again shows day 1 on the lawn, with no hash.
