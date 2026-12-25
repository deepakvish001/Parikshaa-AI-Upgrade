## Problem

**List the dishes that have not earned a 4, weakest first, with unrated dishes at the end.**

In the sample, Samosa (2.8) leads, then Idli and Poha (both 3.6), and the unrated Lassi comes last. Vada Pav (4.5) is left out.

## Understand The Problem

There are two separate jobs: choosing rows and ordering them. NULL causes trouble in both.

> **Note:** A comparison with NULL is neither true nor false. It is unknown, and `WHERE` keeps only true rows.

An unrated dish has not earned a 4, so it belongs in the list. `rating < 4` alone throws it away.

## Coming Up With The Solution

Take ratings 2.8, 4.0 and NULL.

**Why this example?** It has one value that passes, one on the boundary and one that is missing. Only 2.8 and NULL should stay.

So the filter is `rating < 4 OR rating IS NULL`. For the order, SQLite treats NULL as smaller than every number, so a plain ascending sort would show unrated dishes first. The expression `rating IS NULL` is 0 for rated dishes and 1 for unrated ones. Sorting by it first pushes the unrated to the end.

Ties are settled by `price DESC`, then `dish_id`.

## Writing The Solution

The first tab sorts on the flag. The second replaces NULL with 0 only inside the filter and asks for `NULLS LAST`.

[[code-tabs]]

## Testing / Reflection

Try a table where nothing is rated: every dish appears, ordered by price. Try one where every dish has 4 or more: the result is empty.

**Time complexity:** one scan of `n` rows, then a sort, `O(n log n)`.

**Common mistakes:** forgetting `IS NULL`; letting NULL lead the sort; replacing NULL with 0 in `ORDER BY`.

**Filtering and sorting treat NULL differently, so decide both on purpose.**
