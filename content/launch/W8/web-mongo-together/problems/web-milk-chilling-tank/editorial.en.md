## The idea

The code reads the tank, thinks, and writes a number back. Between the reading and the writing another counter can do the same. MongoDB promises one thing that helps: **a change to one document happens whole or not at all, and two changes to it never run at the same time.** So the question "is there room?" must be part of the change itself.

## What goes wrong

The tank holds 320 litres. Two counters pour 10 litres each:

1. A reads 320. B reads 320.
2. A writes 330. B writes 330.

Twenty litres were poured, ten are in the books. The check for room fails in the same way: both see enough room, and together they are too much.

## Step by step

**1. Add, do not write back.** `{ $inc: { litres } }` says "10 more than whatever is there now". No pour is lost any more.

**2. Put the check into the filter.** An update changes the document only if the filter fits at that very moment:

```js
{ _id: id, $expr: { $lte: [{ $add: ["$litres", litres] }, "$capacity"] } }
```

A plain filter compares a field with a value that you send. `$expr` lets you calculate and compare two fields of the same document. `$lte`, not `$lt`: exactly full is allowed.

**3. Take the tank from the same call.** `findOneAndUpdate` with `returnDocument: "after"` gives the document after this change. Without that option you get the old one.

**4. Nothing came back?** Then nothing was changed, and one more reading tells which answer is right: `404` or `409`.

## Another right way

`capacity` never changes, so you may read it first and send `{ _id: id, litres: { $lte: tank.capacity - litres } }` as the filter. The early reading only prepares the filter; the decision still falls inside the update.

## Common mistakes

- **Look first, then `$inc`.** No pour is lost, but the tank runs over: the look is already old.
- **Pour first, take back if it is too much.** For a moment the tank is too full in the books, and a small pour that would have fitted is refused.
- **`409` for every empty result**, also when there is no such tank.

## The whole solution

[[code-tabs]]
