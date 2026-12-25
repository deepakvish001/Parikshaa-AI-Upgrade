## Problem

**Summarise each theatre from two tables, then place the theatres of every city by three rules.**

## Understand The Problem

Money comes from `shows`, ratings come from `reviews`. A theatre may be missing from either one and must still appear.

> **Note:** A theatre with 3 shows and 4 reviews becomes 12 rows if both lists are joined to it directly. Every ticket is then counted 4 times.

**Why this example?** Two Pune theatres earn the same money, so the second rule decides between them.

## Coming Up With The Solution

The safe order is: shrink each list to one row per theatre, then join. `money` gives takings and the show count. `rating` gives the average.

Join both to `theatres` with `LEFT JOIN`. A missing money row means 0. A missing rating stays NULL, because no rating is not the same as zero stars in the output.

For the places, `ORDER BY takings DESC, avg_stars DESC, shows_run` states the three rules in turn. NULL sorts last in a descending order, which is what we want. `RANK` leaves a gap after a shared place.

The second tab uses subqueries and counts the better theatres.

## Writing The Solution

Three blocks, then one ranking partitioned by `city`. The window order and the output order are different things, so write both.

[[code-tabs]]

## Testing / Reflection

Test a theatre with many reviews, one with none, one that never ran a show, and an exact three-way tie.

**Time complexity:** with `S` shows, `R` reviews and `T` theatres, grouping and sorting cost `O(S log S + R log R + T log T)`.

**Takeaway:** aggregate before you join, and write every tie rule as a sort key.
