**Write `script.js`** so that the pad keeps the score of an innings of 8 balls.

The locked `scoreboard.js` knows no buttons. On `#match` it hears events coming up from inside `#pad`. **You send them:**

| Event | When | `detail` |
|---|---|---|
| `ball` | a pad button is clicked | `{ runs: 4, out: false }`, for `Wicket` `{ runs: 0, out: true }` |
| `innings-end` | after ball 8 or wicket 3, once | |
| `innings-start` | `New innings` is clicked | |

**Innings.** While it runs, the pad's buttons are enabled and `New innings` is `disabled`; when it is over, the other way round. At the end focus goes to `New innings`, at a new start to button `0`.

**Dhol.** From 20 runs on, `scoreboard.js` sends `twenty-up` on `#match` after every ball. Call its `playDhol` only at the first in each innings.

**`Commentary`** is off at first. A click switches it on (`aria-pressed="true"`) or off (`"false"`). While on, `sayBall` in `scoreboard.js` hears each `ball` and writes one line.

**Keys.** `ArrowRight` and `ArrowLeft` move focus to the next or previous pad button, and stop at the ends. For `Tab` the pad is one stop: the button that had focus last, at first `0`.

**Example.** `6`, `6`, `6`, `4`: `22/0`, `Ball 4 of 8`, `Dhol played: 1`. One more `6`: `28/0`, still `Dhol played: 1`.
