## The idea

Two things decide which line a pour belongs to, so the `_id` of the group is an object with **two fields**. And `thin` is a count of only some of the pours: add 1 for a thin one and 0 for all others.

## Step by step

**1. Group by two fields.**

```js
_id: { centre: "$centre", animal: { $ifNull: ["$animal", "cow"] } }
```

Pours fall together only when both are equal. `$ifNull` gives the first value, or the second one when the first is `null` or missing. So the old books fall in with the cow milk.

**2. The limit of this pour.** `$cond` is an `if` inside a pipeline: condition, then, else.

```js
{ $cond: [{ $eq: ["$animal", "buffalo"] }, 5.5, 3.5] }
```

The question is "buffalo?" and not "cow?". A pour without an `animal` is not a buffalo, so it gets 3.5. Asked the other way round, it would get 5.5.

**3. Count only the thin ones.**

```js
thin: { $sum: { $cond: [isThin, 1, 0] } }
```

**4. Sort and rename.** The two values are inside `_id`, so sort by `"_id.centre"` and `"_id.animal"`, then lift them out with `$project`.

## The trap: nothing is less than a number

In JavaScript `undefined < 3.5` is false. In an aggregation expression MongoDB can compare any two values, and it has a fixed order for the kinds: missing, then `null`, then numbers. So `{ $lt: ["$fat", 3.5] }` is **true** for a pour that was never tested.

Testing for `null` alone does not help, because in an expression a missing field and `null` are not the same: `{ $ne: ["$fat", null] }` is true when `fat` is missing. Ask for what you want: `{ $isNumber: "$fat" }`.

A filter in `$match` or `find` behaves differently. There `{ fat: { $lt: 3.5 } }` compares only numbers with a number and leaves the untested pours out.

## Another right way

A `$match` cannot replace the `$cond` here: it would throw the good pours away, and their litres with them. But with `$switch` you can write one branch for each animal, which reads better once there are goats too.

## Common mistakes

- **`$lte` for `$lt`**: milk exactly on the limit becomes thin.
- **`"cow"` in the label, but the limit from the raw field**: the old books then need care in two places.

## The whole solution

[[code-tabs]]
