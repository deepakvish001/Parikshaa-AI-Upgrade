## The idea

`$push` can do more than add. Give it `$each` with a list of new values, and it takes helpers beside it: `$sort` puts the whole list in order, and `$slice` cuts it. The database always works in this order: add, sort, cut. So the board is never longer than it should be, and no second step is needed.

[[code-tabs]]

## Two ends of a list

- `$slice: 5` keeps the **first** five. After sorting high to low, these are the best.
- `$slice: -3` keeps the **last** three. New names are added at the end, so these are the newest, and they stay in the order they came.

`$sort: { score: -1, name: 1 }` compares scores first, high to low. Only for equal scores does it look at the name, A to Z. Both lists change in one `updateOne`, so nobody ever sees a new `top` with an old `last`.

## Why nothing is lost

An update of one document is one step for the database. When eight scores come together, they wait for each other, and each one finds the board as the one before left it.

## Common mistakes

- **Read, change, write back.** Eight teachers read the same old board, each adds one score, and each writes the whole board. The last one wins; the other scores are gone.
- **No second key in `$sort`.** With equal scores, the order then depends on who came first, and so does the fifth place.
- **`$slice: 3` for `last`.** It keeps the oldest three, and no new name ever gets in.
- **`$slice` without `$sort`.** On a full board the new score is the sixth, so it is cut off, even if it is the best of all.
