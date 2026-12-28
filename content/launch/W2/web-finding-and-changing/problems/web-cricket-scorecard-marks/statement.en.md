The Sonpur Tigers want big scores and ducks to stand out. The colours are ready in `style.css`: a row with the class `fifty` is gold, one with the class `duck` is blue. No row gets these classes yet. **Write the function `markRow(row, batter)` in `script.js`.**

- `row` is the element of one row of the card.
- `batter` is an object, for example `{ name: "Asha", runs: 54, out: true }`. `out` is `false` for a batter who was not out (the card shows a `*`).

After the call:

- the row has the class `fifty` when the runs are 50 or more, otherwise it does not have it,
- the row has the class `duck` when the runs are 0 **and** the batter is out, otherwise it does not have it. A `0*` is not a duck.

Some rows have other classes, `captain` or `keeper`. Every row keeps the classes it came with.

The same six rows show both innings. `page.js` calls your function for each row when the page opens, and when someone presses `First innings` or `Second innings`. So an old mark must go when it is no longer true, and pressing the same button twice changes nothing.

**Example.** First innings: Asha (54) and Esha (61*) are `fifty`, Bela (0) is `duck`. Farah (0*) has no mark.
