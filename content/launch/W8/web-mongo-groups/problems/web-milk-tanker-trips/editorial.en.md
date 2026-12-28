## The idea

`$group` adds up documents, but here the cans sit in a list **inside** a document. `$unwind` takes the list apart: a trip with three cans becomes three documents, each with one can in `cans`. After that it is a group like any other.

## The centres

```js
{ $unwind: "$cans" },
{ $group: { _id: "$cans.centre", cans: { $sum: 1 }, litres: { $sum: "$cans.litres" } } },
```

An empty list gives no documents at all, and neither does a missing one. For this report that is just right: no can, no line.

## The trips

Here the same habit loses data: `T-103` would vanish from the report, and nobody gets an error. Tell `$unwind` to keep such a trip:

```js
{ $unwind: { path: "$cans", preserveNullAndEmptyArrays: true } }
```

Now `T-103` comes out as one document **without** the field `cans`. The litres are right by themselves, since `$sum` skips what is missing. The count is not: `$sum: 1` counts documents, and there is one. So count only where a can is:

```js
cans: { $sum: { $cond: ["$cans", 1, 0] } }
```

`$cond` reads "if, then, else", and a missing field counts as false.

`$group` gives its documents in no fixed order, so `$sort` comes after it. Then `$project` gives `_id` its proper name.

## The shorter way for the trips

One trip goes in and one line comes out, so you need not take the list apart at all:

```js
{ $project: {
  _id: 0, trip: "$_id",
  cans: { $size: { $ifNull: ["$cans", []] } },
  litres: { $sum: "$cans.litres" },
} }
```

`$size` counts a list. It stops the **whole** report with an error if a single trip has no list, so `$ifNull` puts `[]` there first. Use `$unwind` when the items of many lists must meet in new groups, as with the centres.

## Common mistakes

- **A plain `$unwind` for the trips**: the empty ones are gone without a word.
- **Keeping the empty ones for the centres too**: then there is a line whose centre is `null`.
- **`$size: "$cans"` alone**: fine until the first old document.

When lines are missing from a report, look at `$unwind` first.

## The whole solution

[[code-tabs]]
