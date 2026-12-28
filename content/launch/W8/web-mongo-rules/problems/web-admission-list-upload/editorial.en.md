## The idea

`insertMany` normally works in order and stops at the first document that is refused. Rows after it are never tried. With `{ ordered: false }` the database tries **every** document, saves the ones it can, and reports all the others together.

[[code-tabs]]

## Reading the error

Even one refused document makes `insertMany` throw. But this error does not mean that nothing was saved. It is a report:

- `err.insertedCount` says how many were saved.
- `err.writeErrors` has one entry for each refused document, and its `index` is the place in the list that **you gave to `insertMany`**, counted from 0.

That list is not the one the clerk sent, because the rows without a name are gone from it. So each good student keeps the row number beside it, and `good[index].row` leads back.

If no good row is left, do not call `insertMany` at all: the driver throws an error for an empty list.

## Why either of two doubles may stay

With `ordered: false` the database may change the order of the inserts to be faster. MongoDB tells us not to rely on that order. If the first one must stay, find the doubles within the list in your own code before you save.

## Another right way

Saving the rows one after another, each with its own `try`, gives the same answer. It is easy to read, but 140 rows then mean 140 trips to the database.

## Common mistakes

- **No `ordered: false`.** One taken number in row 3, and rows 4 to 140 are lost without a word.
- **`row: index + 1`.** It looks right until a row without a name stands above the taken one. Then the clerk corrects the wrong child.
- **`added: 0` in the `catch`.** The clerk sends the list again, and now every row is taken.
- **Looking up the taken numbers first, with no `catch`.** The register does not know about a number that comes twice in the list, so the error still comes.
