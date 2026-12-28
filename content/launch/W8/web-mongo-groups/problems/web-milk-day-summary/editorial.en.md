## The idea

`$group` makes one document for each different `_id`. If `_id` is the same for **every** pour, there is only one group: the whole day. So write a fixed value there, and by custom that value is `null`.

## Step by step

**1. Keep the day** with `$match`, as before.

**2. One group for everything:**

```js
{
  $group: {
    _id: null,
    litres: { $sum: "$litres" },
    pours: { $sum: 1 },
    averageFat: { $avg: "$fat" },
    least: { $min: "$litres" },
    most: { $max: "$litres" },
  },
}
```

`$avg`, `$min` and `$max` work like `$sum`: each looks at one field over the group.

**3. Take `_id` out.** A group always has an `_id`, here `null`. `{ $project: { _id: 0 } }` drops it and keeps the rest.

**4. From a list to an object.** `aggregate` always gives a list, even when only one document can come. The object is `rows[0]`.

**5. The day when nobody came.** You might expect one line full of zeros. But `$group` makes a group only when a document arrives, and here none does. The list is `[]`, and `rows[0]` is `undefined`. So say yourself what such a day looks like:

```js
return { day, ...(rows[0] ?? NOTHING) };
```

`??` takes the right side only when the left side is `undefined` or `null`.

## Why `null` and not 0

A total of 0 litres is true: nothing came. A smallest pour of 0 is not true: it says that someone came with an empty can. `null` says "there is no such number".

## Common mistakes

- **Sending `rows[0]` as it is.** On an empty day Express answers `200` with nothing in it, and the page that reads the JSON breaks.
- **The average of the centres' averages.** With three pours at Kagal and one at Murgud, that one pour would count as much as the other three together. Take the mean over the pours.
- **`$first` and `$last` for least and most.** They give the first and last document that arrives, not the smallest and the biggest.

## The whole solution

[[code-tabs]]
