The caterer is paid by the plate. **Write `script.js`** so that the page lists `FAMILIES` (`data.js`, fixed) and the buttons work, by mouse and keyboard.

**The list.** `#families` has one `<li>` for each family, the most plates first. Equal numbers stand in the order of `FAMILIES`. In it:

- An `<h2>`: `Iyer family`, and a `<p>`: `6 plates`, or `1 plate`.
- Three buttons, `−`, `+` and `Remove`. Their accessible names are `One plate less for Iyer family`, `One plate more for Iyer family` and `Remove Iyer family`.

A family has 1 to 20 plates: at 1 its `−` is `disabled`, at 20 its `+`.

**The total.** `#total` says `6 families, 36 plates`; for one it says `1 family` and `1 plate`. With nobody left it says `No family on the list`.

**The focus.** After every press, order, plates and total are right, and the focus is not lost:

- After `−` or `+` it is on the same button of the same family, also when the family has moved in the list.
- If this button is now `disabled`, it is on that family's other one, `+` or `−`.
- After `Remove` it is on `Remove` of the family now in that place, or of the new last one if the last was removed.
- With nobody left it is on the heading `#heading`.

**Example.** The Banerjees stand fourth with 4 plates. After `+` they stand third with 5, and the focus is on their `+`.
