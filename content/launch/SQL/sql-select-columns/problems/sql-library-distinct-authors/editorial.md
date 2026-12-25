## Problem

**List every author in the library once.**

In the first sample `Premchand` wrote two of the four books but appears once on the board.

## Understand The Problem

Each row of `books` is one copy. So the same author can fill many rows. The board needs one row for each different name, and only that name.

> **Note:** `DISTINCT` compares the whole selected row. If you also select `shelf`, one author on two shelves gives two different rows.

## Coming Up With The Solution

First select only `author`. You get the right names, but with repeats. Then ask SQL to keep one of each: that is `DISTINCT`.

**Why this example?** Give `Premchand` one book on shelf `H1` and one on `H2`. He must still appear once. This catches any query that also looks at the shelf.

## Writing The Solution

Write `SELECT DISTINCT author` and then `FROM books`. There is one column in the result. The second tab gets the same names with grouping, which you will study later.

[[code-tabs]]

## Testing / Reflection

Four copies of one book give one name. Two authors on one shelf give two names. An empty table gives no rows.

**Time complexity:** one scan of `books`, then SQLite keeps the names it has seen in a sorted temporary index, about `O(n log k)` for `n` copies and `k` authors. An index on `author` would let it skip that step.

**Remember:** select only what must be unique, then add `DISTINCT`.
