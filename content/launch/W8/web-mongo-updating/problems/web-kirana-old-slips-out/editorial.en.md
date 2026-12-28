## The idea

`deleteOne` and `deleteMany` take the same filter as `find`. The difference is that a wrong filter in `find` shows a wrong list, and a wrong filter in `deleteMany` loses the data. There is no undo.

The most dangerous filter is the empty one. `{}` means "every document", so `deleteMany({})` empties the whole collection. The way to it is short: a filter that is built from what the caller sent, and a caller who sent nothing.

## Step by step

**1. One slip.** `deleteOne` gives back a report with `deletedCount`, which is 0 or 1. That is all you need for `true` or `false`; no `findOne` before it.

**2. First the day, then the database.** Make the midnight and look whether it is a date at all. A missing day gives the text `undefinedT00:00:00+05:30`, which is no date either, so one test catches every case:

```js
const midnight = new Date(`${day}T00:00:00+05:30`);
if (Number.isNaN(midnight.getTime())) return null;
```

**3. Many slips.** `{ paidOn: { $lt: midnight } }` compares dates only with dates. A slip with `null`, or without the field, is not "less than" any date, so it stays without another condition.

## Common mistakes

- **Adding the condition only `if (day)`.** Without a day the filter stays `{}` and all slips go, the unpaid ones too.
- **`$not` with `$gte`.** It sounds like the same thing, but it finds everything that is not on or after the day, and that includes `null` and a missing field.
- **`new Date("2026-10-01")`.** This is midnight in UTC, 5:30 in the morning in India. A slip paid at 1 at night would go a day too soon.
- **Always answering 204.** No error came, but perhaps nothing was deleted.

A good habit: run the filter with `find` or `countDocuments` first and look at what would go.

## The whole solution

[[code-tabs]]
