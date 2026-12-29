**Write `script.js`** so that the page lists `FAMILIES` (`data.js`, fixed) and the buttons work, by mouse and keyboard.

**List.** `#families` has one `<li>` per family, most plates first. Equal numbers keep the order of `FAMILIES`. In it:

- An `<h2>`: `Iyer family`, and a `<p>`: `6 plates`, or `1 plate`.
- Three buttons, `−`, `+` and `Remove`, with accessible names `One plate less for Iyer family`, `One plate more for Iyer family` and `Remove Iyer family`.

A family has 1 to 20 plates: at 1 its `−` is `disabled`, at 20 its `+`.

**Total.** `#total` says `6 families, 36 plates`; for one `1 family` and `1 plate`. With nobody left, `No family on the list`.

**Focus.** After every press, order, plates and total are right, and focus is not lost:

- After `−` or `+` it is on the same button of the same family, also when the family has moved.
- If this button is now `disabled`, it is on that family's other one.
- After `Remove` it is on `Remove` of the family now in that place, or of the new last one if the last was removed.
- With nobody left it is on the heading `#heading`.

**Example.** The Banerjees stand fourth with 4 plates. After `+` they stand third with 5, and focus is on their `+`.
