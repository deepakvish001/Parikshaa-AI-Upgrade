A class made this chart about its roof garden. Now `103 litres` looks like a hundred and three, but the class means 10³: a thousand.

Four small tags put this right:

| Tag | Use | Example |
|---|---|---|
| `<sub>` | a number that stands low | `N<sub>2</sub>` |
| `<sup>` | a number that stands high | `5 cm<sup>2</sup>` |
| `<abbr>` | a short form; `title` holds the long form | `<abbr title="Kilogram">kg</abbr>` |
| `<time>` | a date or time; `datetime` holds it for programs | `<time datetime="2027-03-05">5 March 2027</time>` |

`datetime` has one fixed form: a date is `YYYY-MM-DD` (year, month, day), a time is `HH:MM` on a 24-hour clock. So 4:05 pm is `16:05`.

**In `index.html`, add these tags:**

- `<sub>` around the `2` of `CO2`, `H2O` and `O2`
- `<sup>` around the `2` of `m2` and the `3` of `103`
- `<abbr>` around the **first** `RWH` (`Rainwater harvesting`) and around `PTA` (`Parent Teacher Association`)
- `<time>` around `14 November 2026`, `10:30 am`, `2:15 pm` and `6 November 2026`, each with its `datetime`

Only the small number goes into `<sub>` or `<sup>`. Ready-made signs like `²` do not count. All words and numbers stay as they are.
