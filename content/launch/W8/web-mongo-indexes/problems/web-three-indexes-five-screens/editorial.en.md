## The idea

Do not begin with the screens, begin with **what they fix to one value**. Two fix the branch, two the technician, one nothing. Screens that fix the same field can share an index that begins with it. That makes three groups, and three indexes.

For the order of fields inside an index there is a good rule of thumb: first what is **equal**, then what is **sorted**, then what is a **range**. And at the end, what is only read.

## Step by step

**1. The branch.** `/numbers` may open no document, so `branch` must come first and `status` must be in the index too. `/queue` wants `promised` in order. Two answers are right:

| Index | How `/queue` reads it |
|---|---|
| `{branch: 1, status: 1, promised: 1}` | two runs, waiting and in work, each in order; MongoDB merges them (SORT_MERGE), about 20 keys |
| `{branch: 1, promised: 1, status: 1}` | one run in order, passing over other states in the keys; here 30 to 50 |

The second one gets worse the more finished jobs lie in front.

**2. The technician.** `/book` walks `takenOn` from the newest end; an index can be read both ways. `/month` takes a piece of the same list. With `bill` as the last field its sum comes from the keys alone. This is a **covered** query: `looked` is 0, and `_id` must be left out of the answer.

**3. Brand up, bill down.** `{brand: 1, bill: -1}` fits, and so does `{brand: -1, bill: 1}` read from its end. `{brand: 1, bill: 1}` does not: turned round, both turn.

## What does an index cost?

A new job is one document and one entry in each index: with three and `_id_` that is four entries, with five it is six. A changed `status` moves an entry in each index that holds it. So the last field, there only to be read, is not free either: add it for a screen that is opened all day.

## When not to share

If one screen is opened every second and another once a month, build for the first and let the second wait.

## Common mistakes

- **Three indexes of one field.** MongoDB as a rule uses one index for a query; the rest it filters and sorts by hand.
- **`status` in front**, because the queue asks for it. Then `/numbers` has no beginning.
- **Trusting IXSCAN.** An index was used, and still 500 documents may have been opened. Read `looked` and `keys`.

## The whole solution

[[code-tabs]]
