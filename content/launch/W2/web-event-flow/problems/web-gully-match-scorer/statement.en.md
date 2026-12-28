Bittu's lane plays 8 balls an innings. **Write `script.js`** so that the pad keeps the score.

The locked `scoreboard.js` knows no buttons. It listens on `#match` for events that come up from inside `#pad`. **You send them:**

| Event | When | `detail` |
|---|---|---|
| `ball` | a button of the pad is clicked | `{ runs: 4, out: false }`, for `Wicket` `{ runs: 0, out: true }` |
| `innings-end` | after ball 8 or wicket 3, once | |
| `innings-start` | `New innings` is clicked | |

**The innings.** While it runs, the pad's buttons are enabled and `New innings` is `disabled`; when it is over, the other way round. At the end the focus goes to `New innings`, at a new start to the button `0`.

**The dhol.** From 20 runs on, `scoreboard.js` sends `twenty-up` on `#match` after every ball. Call its `playDhol` only at the first one in each innings.

**`Commentary`** is off at first. A click switches it on (`aria-pressed="true"`) or off (`"false"`). While it is on, `sayBall`, also in `scoreboard.js`, hears each `ball` and writes one line.

**Keys.** `ArrowRight` and `ArrowLeft` move the focus to the next or previous button of the pad, and stop at its ends. For `Tab` the pad is one stop: the button that had the focus last, at first `0`.

**Example.** `6`, `6`, `6`, `4`: `22/0`, `Ball 4 of 8` and `Dhol played: 1`. One more `6`: `28/0`, and still `Dhol played: 1`.
