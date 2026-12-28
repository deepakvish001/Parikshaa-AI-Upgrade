## The idea

`$group` takes the documents in the order in which they arrive. A sum does not care about that. But "the last one" and "a list from early to late" do. So put the pours in order of time **before** the group.

## Step by step

**1. Sort first.** `{ $sort: { at: 1 } }`: the earliest pour comes first, the latest last. Sorting by `at` alone is enough; within each member the order is then right too.

**2. One card for each member.**

```js
{
  $group: {
    _id: "$member",
    name: { $last: "$name" },
    last: { $last: { at: "$at", litres: "$litres" } },
    litres: { $push: "$litres" },
  },
}
```

- `$push` puts one value of each document into a list, in the order of arrival.
- `$last` takes the value from the last document of the group. You may give it a whole object, and then `at` and `litres` surely come from the same pour.
- `name` comes from the latest pour too. The `_id` is only the number: with the name in it, a member whose spelling was put right would get two cards.

**3. Sort again.** The groups themselves come out in no fixed order. The first `$sort` was for the insides of the cards, this one is for the cards.

## Why not sort afterwards

After the group a card holds a finished list, and a `$sort` stage only moves whole documents. It cannot turn a list inside one. (`$sortArray` can, but then the list must still hold the moments.)

## At work

A list made with `$push` grows with every pour, and one document may not be larger than 16 MB. For a card of a month that is far away. For ten years of pours, keep only the latest few: `$lastN` does that.

## Common mistakes

- **No sort at all.** It looks right as long as the pours were written in order of time, and goes wrong with the first centre that sends its pours late.
- **`$addToSet` for `$push`.** It keeps equal values only once, and in no fixed order. Two mornings with 5 litres become one.
- **`$max` for the last pour.** The largest pour is not the latest one.
- **`$first` for the name**, because "it is the same everywhere". It is, until someone corrects it.

## The whole solution

[[code-tabs]]
