## The idea

This is a group again, but not by a value: by the **range** the value falls into. A stage for just that exists, `$bucket`. You give it the edges and it finds the band for each pour.

## Step by step

**1. The edges.** Five numbers make four bands:

```js
{
  $bucket: {
    groupBy: "$fat",
    boundaries: [3, 3.5, 4.5, 6, 10],
    default: "rest",
    output: { pours: { $sum: 1 }, litres: { $sum: "$litres" } },
  },
}
```

The lower edge belongs to a band, the upper one does not. So 3.5 goes into the second band and 10 into none, just as asked.

**2. The rest.** `default` is the `_id` of a group for everything that has no band: 2.5, 10, `null`, a missing field. Without it, one such pour makes the **whole report** fail. A text is a safe name for it. A number must not lie between the edges.

**3. The empty bands.** `$bucket` works like `$group`: a band into which nothing falls does not come out. The database cannot tell you about pours that are not there, but you know the bands. So walk through your own list of edges and look up what came:

```js
const found = new Map(rows.map(({ _id, ...sums }) => [_id, sums]));
```

The `_id` of a band is its lower edge. What the map does not have gets `0` and `0`. That gives you the order as well.

## Another right way

One `$match` with a `$group` for each line works too, or a `$facet` with five parts. Take care with the last line: in a filter, `{ fat: { $lt: 3 } }` finds only numbers. Pours without a reading need a condition of their own.

## Common mistakes

- **`$gte` and `$lte` together.** A pour on an edge is then counted in two bands, and the lines add up to more milk than there was.
- **No `default`.** All goes well for weeks, until the machine writes one odd number.
- **`$bucketAuto`.** It chooses the edges by itself so that the bands are about equally full. Here the edges are given.

A quick check for every report like this: the pours of all lines together must be the pours of the day.

## The whole solution

[[code-tabs]]
