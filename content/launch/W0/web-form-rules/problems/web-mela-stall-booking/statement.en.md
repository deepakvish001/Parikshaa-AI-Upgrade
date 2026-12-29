**Change the four `<input>` tags in `index.html`** so that the browser itself holds back a wrong booking.

1. **Stall name**: must be filled in.
2. **Front in feet**: a number field, must be filled in. The smallest stall is `6` feet, each next size is `4` feet more, and the largest is `22`. So only 6, 10, 14, 18 and 22 are right.
3. **First day**: a date field, must be filled in. The mela runs from 12 January 2027 to 18 January 2027, and both days are allowed.
4. **Helpers**: a number field, whole numbers from `1` to `4`. It may stay empty.

Keep each field's `id`, `name` and label. `office.js` is ready: it writes each booking the browser lets through under **What the office received**.

**Example.** `Bangle Corner`, `10` feet, 13 January 2027 and `2` helpers: the office receives `Bangle Corner: 10 feet from 2027-01-13. Helpers: 2.` With `8` feet it receives nothing, and the page still says `No booking yet`.
