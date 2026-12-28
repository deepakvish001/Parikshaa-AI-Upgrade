## The idea

It looks as if the script must remember a month, a focused cell and a row. One date is enough: the **active** day. The month on the page is its month, the stop for Tab is its cell, and every key is a sum on it. Change the date, draw the grid again, give the focus to its cell.

## Step by step

**1. Let `Date` do the sums.** Day 32 of December is 1 January, and day 0 of a month is the last day of the month before:

```js
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const daysIn = (year, monthAt) => new Date(year, monthAt + 1, 0).getDate();
```

So the arrows need no question about the end of a month or a year.

**2. Turn the week.** `getDay()` gives 0 for Sunday. `(date.getDay() + 6) % 7` gives 0 for Monday and 6 for Sunday. It tells how many places before day 1 stay empty, and how far `Home` and `End` have to go.

**3. Draw week by week.** Start from the Monday of the first week. Its number may be 0 or less; such places become empty cells. December 2026 begins on a Tuesday and needs 5 rows, February 2027 begins on a Monday and needs 4.

**4. Draw, then focus.** New cells replace the old ones, and the focus goes with the old ones. So `moveTo` always ends with the `focus()` of the new cell. The two month buttons only draw: the person is still at the button.

**5. Be careful with a short month.** `new Date(2027, 1, 31)` is 3 March. From 31 January the `Next month` button would jump over February. Take the smaller of the two numbers:

```js
Math.min(active.getDate(), daysIn(year, monthAt))
```

**6. One gate for choosing.** The click and the keys both call `choose()`, and `isOpen` is asked there. A closed day can be reached, so a keyboard user hears why it is not free.

## Common mistakes

- **Comparing only the number of the day.** Then 17 is green in every month.
- **Comparing with `===`.** Two `Date` objects of one day are two objects. Compare `getTime()`.
- **`toISOString()` for a date.** It is written in UTC: midnight in India is still the evening before there.
- **Every day a stop for Tab.** Thirty presses to get past the calendar.

A full date grid often has Page Up and Page Down for the months too.

## The whole solution

[[code-tabs]]
