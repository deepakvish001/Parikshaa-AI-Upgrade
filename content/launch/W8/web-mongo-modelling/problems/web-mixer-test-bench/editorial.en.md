## The idea

One document with all readings has no end. One document for each reading makes millions of tiny ones, each with its own `_id` and its own place in every index. Between the two lies a **group with an end**: an hour of one bench. At one reading in ten seconds it holds 360 at most, and then a new one begins.

The group also carries what people ask for: count, sum, least and greatest. The page of a day reads at most 24 small results, and leaves the lists out.

## Step by step

**1. Make the `_id` from the reading.** Bench and hour name the document. The hour comes from `hourOf`, because the text `04:45Z` and the text `10:15+05:30` are the same moment.

**2. Update, or make it.** With `upsert: true` the first reading of an hour makes the document, and all others change it:

```js
{
  $setOnInsert: { bench, hour },
  $inc: { count: 1, sum: temp },
  $min: { min: temp }, $max: { max: temp },
  $push: { readings: { at: new Date(at), temp } },
}
```

On a field that is not there, `$inc` starts from 0, while `$min` and `$max` take the value itself. So `-4` is right at once as the greatest.

**3. Work out the average when reading:** `sum / count`. An average alone cannot take a new reading, as it does not know how many it stands for.

## Why the `_id` matters

Two first readings at the same moment can both find nothing, and both want to insert. An `_id` is unique, so only one insert can win. MongoDB tries the other again by itself, and it becomes an update. With a filter such as `{ bench, hour }` and no unique index, you could get **two** documents for one hour.

## How big should a group be?

| Group | Readings | Good for |
|---|---|---|
| a minute | 6 | hardly fewer documents |
| an hour | 360 | pages by hour and day |
| a month | about 260,000 | too big: each write works on a huge document |

Choose what is read together and stays at some hundreds. MongoDB also has **time series collections**, which do this grouping for you.

## Common mistakes

- **Reading, changing, writing back.** Readings that come together get lost.
- **The first 13 letters as the hour.** Right until a meter sends `Z`.
- **A start value of 0** for the greatest.
- **Sending the list along** to a page that shows only numbers.

## The whole solution

[[code-tabs]]
