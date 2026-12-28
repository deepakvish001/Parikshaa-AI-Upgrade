## The idea

A place is not something a member has alone. It depends on the others at the same centre. `$group` would melt all of them into one document. A **window** lets each document look at its neighbours and stay a document of its own: `$setWindowFields`.

## Step by step

**1. One line for each member at each centre.** Keep the month, then group by both fields and add up the litres.

**2. The best pour, on the way.** Sort before the group, largest first and the earlier day before the later. Then the first pour of each group is the best one:

```js
best: { $first: { day: "$day", litres: "$litres" } }
```

**3. The place.**

```js
{
  $setWindowFields: {
    partitionBy: "$_id.centre",
    sortBy: { litres: -1 },
    output: { place: { $rank: {} } },
  },
}
```

- `partitionBy` makes the count begin again at 1 for each centre.
- `sortBy` says what counts: most litres first. `$rank` takes exactly one field here. That is right for us: a second field, such as the member number, would break the ties.
- `$rank` gives equal litres the same place and then leaves a gap.

| litres | 11.5 | 8 | 8 | 3 |
|---|---|---|---|---|
| `$rank` | 1 | 2 | 2 | 4 |
| `$denseRank` | 1 | 2 | 2 | 3 |
| `$documentNumber` | 1 | 2 | 3 | 4 |

**4. Only now keep the places up to 3**, with `$match`. Fetch the names after that, for the few who are left.

**5. Sort at the end.** The window's `sortBy` is only for the counting. It promises nothing about the order of the answer.

## Another right way

Fetch the totals sorted by litres and count in JavaScript: the place is 1 plus the number of members at that centre with **more** litres. That is also the best way to say what a rank is.

## Common mistakes

- **Cutting after three members.** With two on place 3, one of them is sent home, and only the member number decided who.
- **`$denseRank`.** The fourth best member gets a medal.
- **`$max` with an object for `best`.** With equal litres it compares the day next, and takes the later one.

One warning: litres here come in halves, and such sums are exact. With 0.1 and 0.2 two equal totals can differ in the last digit, and the tie is gone. Then round before you rank.

## The whole solution

[[code-tabs]]
