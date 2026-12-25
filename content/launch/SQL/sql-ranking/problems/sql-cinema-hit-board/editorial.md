## Problem

**For each cinema, list the shows that finish in places 1 to 3, keeping all ties.**

## Understand The Problem

The place is counted inside one cinema, and it counts **shows** ahead, not different ticket values. A tie can make the board longer than three rows, or leave no second place at all.

> **Note:** "1 plus the number of rows ahead of me" is the definition of `RANK`.

## Coming Up With The Solution

**Why this example?** Two shows share third place with 120 tickets. Both must appear, so `ROW_NUMBER` is out.

Now picture 200, 200, 150, 140. `RANK` gives 1, 1, 3, 4: the 140 show misses the board. `DENSE_RANK` gives 1, 1, 2, 3 and lets it in, which breaks the rule.

## Writing The Solution

Remove cancelled shows, compute `RANK()` partitioned by cinema and ordered by tickets descending, then keep `place <= 3` in the outer query. The second tab counts the shows ahead with a correlated subquery, straight from the definition.

[[code-tabs]]

## Testing / Reflection

Dry run of the first sample at Galaxy: 210 is first, 180 second, both 120 shows third, and the 95 show is fifth. The cancelled show is gone before ranking.

**Time complexity:** the window sorts shows by cinema and tickets, `O(N log N)`. The counting method can reach `O(N^2)` for one large cinema without an index on `(cinema, tickets)`.

> **Note:** A cinema with only two shows still has a board; nothing requires three rows.

**Common mistakes:** finding the third-highest value with `OFFSET 2`, which drops cinemas with fewer than three shows; using `DENSE_RANK`; letting cancelled shows be placed.
