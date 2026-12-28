The order of the farewell night changes until the last hour. **Write `script.js`**: draw the show, and let two buttons on each act change its place. `acts.js` gives you `acts` (`title` and `minutes`), `START`, `GUEST`, and `clock(minutes)` for a time like `7:05 pm`.

**Each act is one `<li>` in `#show`**, made from the template `#act-row`:

- `.what` holds the title, `.mins` holds for example `15 min`.
- `.time` holds the start. The first act starts at `START`, each next one when the act before it ends.
- The two buttons get an `aria-label` with the title: `Move up: Hostel skit` and `Move down: Hostel skit`.

**A click** moves that act one place up or down. What depends on the order is right again:

- All the start times.
- `#guest`, the title of the act on stage at `GUEST` (7:00 pm). An act that starts exactly then is on stage, one that ends exactly then is not.
- `Move up` of the first act and `Move down` of the last act are `disabled`. The others are not.

**The focus** stays on the same button of the same act. If that button is now disabled, the focus goes to the act's other button.

**Example.** `Move up: Thank-you speech` puts the speech fourth, at `7:00 pm`. `Band set` is last now, at `7:05 pm`, and `#guest` says `Thank-you speech`.
