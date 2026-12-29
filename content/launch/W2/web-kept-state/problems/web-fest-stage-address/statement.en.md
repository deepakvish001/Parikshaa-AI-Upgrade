**Write `script.js`** so that the address remembers which day and stage of the fest programme is open.

The read-only `showProgramme(day, stage)` draws it, for example `showProgramme("2", "lawn")`. Days are `1`, `2`, `3`, stages `lawn`, `hall`, `steps`.

- **The buttons** (`data-day`, `data-stage`) each change their own part and keep the other. The hash is then written in full, day first: `#day=2&stage=hall`. Every change adds one history step.
- **Pressing what is already shown** changes nothing and adds no step, on the first visit too.
- **Whenever the hash changes**, by button, link, Back or Forward, the programme in the hash is shown.
- **When the page opens** with a hash, that programme is shown. The parts may come in either order. A missing or unknown day counts as `1`, a missing or unknown stage as `lawn`; the other part is kept. Opening the page does not change the address.

The bar at the top is read-only: it shows the hash, and its buttons go back and forward.

**Example.** Press Day 2, then Hall: the hash is `#day=2&stage=hall`. Back shows day 2 on the lawn, Back again day 1 on the lawn, with no hash.
