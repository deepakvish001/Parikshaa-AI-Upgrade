## The idea

An index is a sorted list. It helps when you know **where a thing begins**, as in a phone book: all names with "Sha" stand together, but nobody can turn to the page of "names with *arm* in the middle".

**The model** needs no trick. `fits` holds a list, and an index on it has **one entry for each element**. A part that fits three phones stands in three places. This is called a multikey index; you write it like any other, and `{ fits: "Redmi Note 13" }` finds the whole element.

**The word** stands somewhere in a long name. `/disp/i` on an index over `name` reads all 900 keys, because "display" may follow any other word. So give each word a place of its own: a second list, `words`, in small letters, with an index.

## Step by step

**1. Cut the name.** `"Back cover (blue)"` becomes `["back", "cover", "(blue)"]`. Do it when a part is added **and** when it is renamed.

**2. Bring the old parts along.** An update with a pipeline reads each document's own name:

```js
parts.updateMany({ words: { $exists: false } }, [{ $set: { words: { $split: [{ $toLower: "$name" }, " "] } } }]);
```

The filter makes the second start cheap in writes.

**3. Ask from the start.** `/^disp/` is a range for the index, from `disp` up to `disq`. It needs all three: the `^`, no `i` flag, and small letters on both sides.

**4. Escape what was typed.** In a pattern `6.5` also finds `645`, and `(bl` is no pattern at all.

## Without a pattern

A range does the same, with a trap. Over a list, `{ $gte: "disp", $lt: "disq" }` may be met by **two different** words. `$elemMatch` asks both of one word:

```js
{ words: { $elemMatch: { $gte: from, $lt: from + "\uffff" } } }
```

## When is this right?

For names, tags and codes. Long texts, spelling mistakes and "best match first" are work for a real text search. And every element is one more entry to write: five words, five entries. Two lists cannot stand in one compound index; MongoDB refuses a document with a list in both fields.

## Common mistakes

- **An index on `name`** and a pattern without `^`: the plan says IXSCAN, and still every key is read. Look at the keys, not at the name of the stage.
- **`/^disp/i`**: with the `i` the index cannot tell where to begin.
- **A copy that nobody updates.**

## The whole solution

[[code-tabs]]
