**Write `script.js`** so that the buttons score one over of six balls and `Undo` takes balls back.

`BATTERS` in `data.js` holds the names. The first two start, and `Ravi` is on strike.

**Each button `.ball`** adds one ball:

- `0` to `6`: so many runs. After `1` or `3` the batters change places, so the other is on strike.
- `Out`: one wicket. The next name in `BATTERS` comes on strike.
- `Wide`: 1 run, but not one of the six balls. The strike stays.

**Board**

- `#score` says `5 for 1` (runs, wickets), `#count` says `3 of 6 balls`, `#strike` says `Meena is on strike`.
- `#log` holds one `li` for each ball, wides too, with its button's text.
- After six counted balls all `.ball` buttons are `disabled`. Nothing else changes, not even the strike.

**`#undo`** takes back the last ball and all it did: runs, wicket, count, strike. It works again and again, back to the start. It is `disabled` only when no ball is left.

**Example.** `1`, `Out`, `4`: `5 for 1`, `3 of 6 balls`, `Meena is on strike`. Undo twice: `1 for 0`, `1 of 6 balls`, `Imran is on strike`.
