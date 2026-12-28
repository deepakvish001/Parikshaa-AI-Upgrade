## The idea

A pipeline does its stages from top to bottom, and each stage sees only what the one before it gave. So this problem is about **order**: say the report as a sentence, and write the stages in the order of the sentence.

> Take the pours of the month, add them up for each member, keep those with enough, put the most first, cut after `top`.

## Step by step

**1. The pours of the month.** Both ends count, so `$gte` and `$lte`. A day written as `YYYY-MM-DD` sorts as text just as it does in time.

```js
{ $match: { day: { $gte: from, $lte: to } } }
```

**2. Add up for each member:** `$group` with `_id: "$member"`.

**3. Keep those with enough.**

```js
{ $match: { litres: { $gte: atLeast } } }
```

The same stage as before, but it stands after the group. So `litres` here is the member's total, no longer one pour. If you know SQL: a `$match` before the group is `WHERE`, after it `HAVING`.

**4. Sort, then cut.**

```js
{ $sort: { litres: -1, _id: 1 } },
{ $limit: top },
```

`-1` is from big to small. `_id` is the member number here, and it decides when the litres are equal.

**5. Right names.** `{ $project: { _id: 0, member: "$_id", litres: 1 } }` gives `_id` its new name.

## Why the second sort field matters

If you sort by `litres` alone, MongoDB may give members with equal litres in any order, and another order the next time. With a limit behind it, a member could be on the board today and gone tomorrow, with no new milk. **A sort that a limit follows needs a last field that is never equal.**

## Common mistakes

- **`atLeast` in the first `$match`.** That asks for single pours of 20 litres. Someone who brings 7 litres every day is lost.
- **`$limit` before `$sort`.** It keeps any three members, then puts those in order. Before the group it is worse: only three pours are added up.
- **`$gt` in place of `$gte`.** Exactly 20 litres is enough.

## The whole solution

[[code-tabs]]
