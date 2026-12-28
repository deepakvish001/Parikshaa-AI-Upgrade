## What we saw

A page that works, a status `200`, an empty log, and 6,500 rupees too few. Nothing broke. So we do not look for an error, we look for one row and follow it.

## What to ask next

Is it the page or the server? The register and the report stand on one page, and only the report is wrong. Its answer has no line for 30 November, so the page never got one. Now take the two bookings and read their start as it is kept:

```
Gangapur Road XI   2026-11-30T13:30:00Z
Night Riders       2026-11-08T20:30:00Z
```

The `Z` at the end means UTC, the time of Greenwich. Nashik is 5 hours 30 minutes ahead. `20:30` on the 8th in Greenwich is `02:00` on the 9th in Nashik. The register says so, because it asks for `Asia/Kolkata`.

Next, the report. `takings` makes two borders and compares. Print them once:

```
first  2026-11-01T00:00:00.000Z
last   2026-11-30T00:00:00.000Z
```

There is the first cause. `new Date("2026-11-30")` is not a day, it is one moment: the very first of that day, and in UTC. In Nashik it is 5:30 in the morning. All that starts later on the 30th is "after the last day".

The second cause is in `lib/days.js`. `toISOString()` always writes UTC, so its first ten letters are the date in Greenwich. Every match that starts between midnight and 5:30 in Nashik lands on the day before.

## The repair

Both faults ask the same question: which day is it in Nashik? Answer it in one place, and then compare days with days:

```js
const day = dayOf(new Date(booking.start));
if (day < from || day > to) continue;
```

`dayOf` moves the moment by 5.5 hours and then cuts the text. India has no summer time, so a fixed step is right here. For other countries let `Intl.DateTimeFormat` with a `timeZone` do it. Texts like `2026-11-09` sort as dates do, so `<` and `>` work, and there is no "last moment of the day" to get wrong.

## Repairs that only look right

- **One day more at the end.** The report for November is now right, in this November. But a match on 1 December at 0:10 at night comes in, and one on 1 November at 0:30 is lost.
- **Only the last border as `T23:59:59+05:30`.** The end is right, the first border is still in UTC, so the first night of the month is missing.
- **`getDate()` in place of `toISOString()`.** That is the date where the server stands. Ours runs in UTC, so nothing changes. On your laptop in India the line for 9 November would look repaired.
- **Moving the start by 5.5 hours and the borders as well.** Moved twice: the evening of the 30th falls out again.

## How to see it sooner

Test dates at the edges: 0:30 at night, 11:30 in the evening, the first and the last day, a range of one day. And run the tests with `TZ=UTC`, as most servers do, not only on a laptop in India.

[[code-tabs]]
