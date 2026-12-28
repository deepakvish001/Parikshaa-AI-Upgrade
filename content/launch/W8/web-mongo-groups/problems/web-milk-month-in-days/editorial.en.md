## The idea

A `Date` in MongoDB is a moment, and it is kept in UTC. Which **day** that moment belongs to depends on whose clock you read. At 05:15 on 1 December in India, it is still 23:45 on 30 November in UTC. So India's clock is needed in **two** places: for the name of the day, and for the two ends of the month.

## Step by step

**1. The name of the day.** `$dateToString` turns a moment into text, and `timezone` says whose clock to read:

```js
{ $dateToString: { date: "$at", format: "%Y-%m-%d", timezone: "+05:30" } }
```

Use this text as the `_id` of the group, and all pours of one Indian day fall together. For months the format is `"%Y-%m"`. The zone may also be written `"Asia/Kolkata"`. For a country that changes its clocks in summer you need such a name, since its offset is not the same all year.

**2. The ends of the month.** December begins in India at 00:00, which is 18:30 on 30 November in UTC:

```js
const startOf = (year, month) => new Date(Date.UTC(year, month - 1) - AHEAD);
```

`Date.UTC` counts months from 0 and rolls over by itself: month 13 becomes January of the next year. So the end of any month is simply the start of the next one.

**3. From, up to but not including.**

```js
{ $match: { at: { $gte: from, $lt: to } } }
```

With `$lt` and the next start you never need to know if a month has 28, 30 or 31 days.

**4. Sort by the label.** Year first, then month, then day, each with its zero in front: such text sorts in order of time.

## Another right way

Make the label first, then keep the documents whose label belongs to the month. It is shorter and correct. But MongoDB must then work out a label for every pour in the books, while two bounds on `at` can use an index. After ten years that is a big difference.

## Common mistakes

- **No time zone.** All milk poured before 05:30 lands on the day before.
- **The right names, but the month cut in UTC.** The earliest pours of the 1st are missing, and those of the next month's 1st are there in their place.
- **Up to the 31st.** In November, JavaScript turns the 31st into 1 December, and that day slips into the list.
- **Grouping by the month alone.** Then December of every year falls into one line.

## The whole solution

[[code-tabs]]
