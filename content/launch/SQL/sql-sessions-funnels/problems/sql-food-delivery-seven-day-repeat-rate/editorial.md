## Problem

**For each month of first orders whose 7-day windows have all had time to close, find the share of customers who ordered again within 7 days.**

## Understand The Problem

There are two clocks. The repeat window belongs to the customer; completeness belongs to the month.

> **Note:** A half-finished month always looks worse than it is, because some customers still have days left.

## Coming Up With The Solution

Say the report date is 5 February and January's only first order was on 3 January. **Why this example?** That customer's window closed long ago, yet January is not complete: someone joining on 31 January has until 7 February. So test the month's last day plus 7, not the latest first order found. In SQLite that date is `date(month || '-01', '+1 month', '-1 day', '+7 days')`.

## Writing The Solution

Keep delivered orders with a customer, take each customer's first date, and join back the orders within 7 days of it. The first order itself is in that join, so two or more rows means a repeat. This gives one row per customer; then group by month and keep only the closed months.

[[code-tabs]]

## Testing / Reflection

Test day 7 and day 8, a cancelled first order, two orders in the same second, guests, a leap-year February and a report date exactly on the boundary. **Time complexity:** grouping plus one indexed join, `O(N log N)` for `N` orders.
