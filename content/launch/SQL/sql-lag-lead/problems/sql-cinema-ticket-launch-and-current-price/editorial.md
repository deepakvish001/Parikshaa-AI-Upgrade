## Problem

**For each film, show the price on its first log entry and on its latest one.**

## Understand The Problem

"First" and "latest" are about `set_on`, not price size.  A paused entry (NULL) is still an entry: if it is the latest, `current_price` is NULL.

> **Note:** Ask whether NULL means "unknown, look earlier" or is a real state. Here it is a real state.

## Coming Up With The Solution

1. A film priced 150, then 130, then 180. **Why this example?** The launch price is not the minimum.
2. A film priced 250, 400, then 90. **Why this example?** The current price is not the maximum.

`FIRST_VALUE(price)` over a window partitioned by `film` and ordered by `set_on` gives the launch price. `LAST_VALUE` looks like its mirror, but it is not. **With `ORDER BY`, the default frame runs from the start of the partition only up to the current row**, so "last" means "the row I am on". We widen the frame to the whole partition. Then every row of a film carries the same two answers, and `DISTINCT` leaves one.

## Writing The Solution

One named window serves both. The second tab finds the two end dates and joins back.

[[code-tabs]]

## Testing / Reflection

On the first sample, Monsoon Mail has 4 rows; each sees 150 as first and 180 as last, so 1 row survives. Paper Boats has a single entry and shows 200 twice.

**Time complexity:** the window sorts each partition, `O(N log N)` (the primary key can supply the order), and `DISTINCT` adds at most another sort. The join version is one grouping plus indexed lookups.

**Common mistakes:** the default frame; `MIN`/`MAX` of price; dropping NULL prices.
