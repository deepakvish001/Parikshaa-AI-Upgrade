## Problem

**Report every category month by month, with change, growth and the one dish that pushed the change.**

## Understand The Problem

Two levels of detail move together: the category total and each dish inside it. Months and dishes can both be missing.

> **Note:** A thing that disappeared still has a change. A join that starts from this month's rows never sees it.

## Coming Up With The Solution

Chicken sells 500 in January and nothing in February. It drove the fall, yet February has no Chicken row. **Why this example?** It rules out building dish changes from this month's dishes only.

First build a calendar per category, `LEFT JOIN` the orders and take `LAG`. For dishes, stack each order twice with `UNION ALL`: as itself, and negated in the following month. Summing per dish and month gives this month minus last month, with missing months counted as 0.

Keep dishes whose sign matches the category, then take the first by size and name.

## Writing The Solution

The second tab numbers months as integers and finds the driver with a correlated subquery over the two months.

[[code-tabs]]

## Testing / Reflection

In the first sample, Kulfi grew but Dessert fell, so Kheer is the driver.

**Time complexity:** `O(N log N)` for N orders, since the calendar holds only categories times months.

**Common mistakes:** `LAG` over months with sales only, using `NULLIF` so a negative base still gives a percent, and picking the biggest mover in either direction.
