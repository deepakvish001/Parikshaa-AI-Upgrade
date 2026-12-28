The booking counter in Coimbatore weighs a parcel and names the price. `booking.js` has four small functions, and `book`, which joins them. The code is right. **Write `booking-test.js`** so that it is green on every right `booking.js`, and red when one of these rules is broken, in a small function or in the way `book` joins them.

| Call | What it gives |
|---|---|
| `chargedKilos(grams)` | Whole kilos; a part of a kilo counts as a whole one: 2000 gives 2, 2001 gives 3 |
| `zoneOf(from, to)` | `"near"` when the first **two** digits of the PIN codes are the same, else `"far"` |
| `charge(kilos, zone)` | Rupees. Near: 40 for the first kilo, 15 for each next one. Far: 70 and 30 |
| `labelsFor(kilos, fragile)` | A list: `"FRAGILE"` if it is fragile, `"TWO PEOPLE"` for more than 20 kilos |
| `book({from, to, grams, fragile})` | An object with `zone`, `kilos` (the charged kilos), `rupees` (the charge for those kilos) and `labels` |

If `grams` is not a whole number above 0, `book` throws an error whose `code` is `"BAD_WEIGHT"`. `fragile` may be left out: then it is not fragile.

**Not promised:** the order of the labels, the words of the error, and that a booking has no other fields.

`node booking-test.js` ends with exit code 0 when all tests are green. The checks run your file with other copies of `booking.js`: right ones, one of them written in another way, and copies with one bug. Use `node:test` and `node:assert/strict`.

Example: 3400 grams from `"641001"` to `"641601"` is `near`, 4 kilos, 85 rupees, with no labels.
