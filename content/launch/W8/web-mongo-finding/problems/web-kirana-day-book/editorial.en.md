## The idea

A day is not a value you can compare for equal. It is a **stretch of time**: from its first moment, up to but without the first moment of the next day. "From, and before" has no hole and no overlap, so each sale falls into exactly one day.

## Step by step

**1. The first moment.** The database keeps moments, not places. So say which midnight you mean: `new Date("2026-11-03T00:00:00+05:30")`. Without the `+05:30` the server's own zone decides, and servers mostly run on UTC.

**2. The next midnight.** Add 24 hours to the start. India never changes its clocks, so this is right for every day, and the end of a month needs no thought.

**3. The filter.** The start is in, the next midnight is not:

```js
sales.find({ at: { $gte: start, $lt: next } });
```

**4. Only the needed fields.** `project` with a `1` names what should come. `_id` is the one exception: it always comes unless you say `_id: 0`. The phone numbers never even leave the database.

## Common mistakes

- **The UTC day.** `new Date("2026-11-03")` is 05:30 in the morning in India. The early milk and bread are missing, and the next morning's are in.
- **"Until 23:59:59".** The last second has a thousand milliseconds. A sale in the middle of it is in no day at all.
- **`$lte` with the next midnight.** That sale is now counted in two days.
- **Adding 1 to the day in the text.** On 31 December you ask for a 32nd.

In a country that changes its clocks, a day may have 23 or 25 hours. There, work out both midnights with a date library.

## The whole solution

[[code-tabs]]
