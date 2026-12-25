## Problem

**Give each line its best live offer, then add up the lines of each order.**

## Understand The Problem

A line can fit 0, 1 or many offers. A plain join returns 1 row per fitting offer, so it changes how many times the line is counted.

- Offers match by category **and** date range.
- A NULL `ends_on` is an offer that is still open.
- A line without an offer must stay, at 0 off.

## Coming Up With The Solution

Take a line of 1000 with 2 live offers, 10 and 20 percent. A direct join makes 2 rows: gross becomes 2000 and discount 300. The right answer is 1000 and 200.

**Why this example?** It breaks both rules at once: the line is counted twice and the offers are stacked.

**Bring the matches back to 1 row per line, then sum per order.**

So there are 2 levels of grouping: `MAX(percent)` per line, then `SUM` per order. The best offer is chosen per line. Lines of one order can be in different categories and get different percents.

> **Note:** Group by `line_id`, not by category or amount, because 2 identical lines are still 2 lines.

## Writing The Solution

The reference uses a `LEFT JOIN` and `MAX` in a CTE. The second tab picks the best offer with a subquery.

[[code-tabs]]

## Testing / Reflection

Order on `starts_on`, on `ends_on` and 1 day later, and check an offer with no end.

> **Note:** `MAX` over no rows is NULL, so `COALESCE` turns it into 0.

**Time complexity:** each line checks the offers of its category; with an index on `offers(category, starts_on)` this stays small. Both groupings cost `O(n log n)`.

**Common mistakes:** summing the joined rows, using an inner join, losing open offers, and taking 1 percent for the whole order.
