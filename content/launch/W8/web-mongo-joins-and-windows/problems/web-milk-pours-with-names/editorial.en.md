## The idea

The names live in another collection. `$lookup` goes there for every pour and brings back what it finds. Two things about its answer decide this problem: it is **always a list**, and when nothing is found it is an **empty list**, not an error.

## Step by step

**1. The day, in order.** `{ $match: { day } }` and `{ $sort: { _id: 1 } }`. The stages after them take the pours one by one and keep the order.

**2. Fetch the member.**

```js
{
  $lookup: {
    from: "members",
    localField: "member",
    foreignField: "_id",
    pipeline: [{ $project: { _id: 0, name: 1, village: 1 } }],
    as: "found",
  },
}
```

Read it as: in `members`, find the documents whose `_id` equals my `member`, and put them into my new field `found`. The small `pipeline` runs on what was found and keeps only the two fields we want.

**3. One instead of a list.** Pour 2 now has `found: [{ name: "Anil Kamble", village: "Murgud" }]`. `{ $first: "$found" }` takes the object out of the list.

**4. Nobody found.** Pour 3 has `found: []`. The first of an empty list is *missing*, and `$project` leaves a missing field out. `$ifNull` puts something in its place:

```js
member: { $ifNull: [{ $first: "$found" }, null] }
```

## Why not `$unwind`

`$unwind: "$found"` also turns the list into one object. But it gives one document **for each element**, and an empty list has none: pour 3 is gone, and 8 litres with it, without any error. With `preserveNullAndEmptyArrays: true` the pour stays, yet the field is still missing and needs `$ifNull` all the same.

## Common mistakes

- **The list stays a list**: `"member": [{ … }]`. Whoever reads the answer has to write `member[0].name`.
- **Building the object by hand**, `member: { name: { $first: "$found.name" }, … }`: for a member who left this gives `{}`, not `null`.
- **No `$sort`**: it looks right as long as the pours were written in order. MongoDB promises no order that you did not ask for.

`$lookup` searches `members` once for each pour. Here that is quick, since `_id` always has an index.

## The whole solution

[[code-tabs]]
