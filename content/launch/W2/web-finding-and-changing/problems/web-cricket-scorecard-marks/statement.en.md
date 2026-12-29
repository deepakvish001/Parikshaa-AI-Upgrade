**Write the function `markRow(row, batter)` in `script.js`** so that big scores and ducks stand out. `style.css` colours class `fifty` gold and class `duck` blue.

- `row` is the element of one row of the card.
- `batter` is like `{ name: "Asha", runs: 54, out: true }`. `out` is `false` for a not out batter (the card shows a `*`).

After the call:

- the row has class `fifty` when runs are 50 or more, otherwise not,
- the row has class `duck` when runs are 0 **and** the batter is out, otherwise not. A `0*` is not a duck.

Some rows have other classes, `captain` or `keeper`. Every row keeps the classes it came with.

The same six rows show both innings. `page.js` calls your function for each row when the page opens, and on `First innings` or `Second innings`. So an old mark must go when no longer true, and pressing the same button twice changes nothing.

**Example.** First innings: Asha (54) and Esha (61*) are `fifty`, Bela (0) is `duck`. Farah (0*) has no mark.
