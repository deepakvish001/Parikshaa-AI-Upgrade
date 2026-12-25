## Problem

**Return one row for every date in the report window, with the number of delivered orders and their revenue.**

## Understand The Problem

A `GROUP BY` on `orders` can only produce dates that exist in `orders`. A quiet day has no row, so it silently disappears. We must first build the calendar, then attach orders to it.

> **Note:** When a report must show "zero" days, the list of days cannot come from the facts table.

**Why this example?** In the first sample, 1 March has no orders at all, and the window crosses from February into March. Both must come out right.

## Coming Up With The Solution

A recursive CTE has two parts. The anchor gives the first row, `start_date`. The recursive step adds one day to the previous row with `date(day, '+1 day')`. The condition `day < last_day` stops it, so `end_date` is produced once and nothing after it. SQLite's date function knows month lengths and leap years.

Next, total the delivered orders per date in a second CTE, and `LEFT JOIN` the calendar to it. Days without a match get NULL, which `COALESCE` turns into 0.

## Writing The Solution

[[code-tabs]]

```sql
WITH RECURSIVE days(day, last_day) AS (
  SELECT start_date, end_date FROM report_window
  UNION ALL
  SELECT date(day, '+1 day'), last_day FROM days WHERE day < last_day
),
daily AS (
  SELECT date(placed_at) AS day, COUNT(*) AS delivered_orders, SUM(amount) AS revenue
  FROM orders
  WHERE status = 'delivered'
  GROUP BY date(placed_at)
)
SELECT d.day,
       COALESCE(x.delivered_orders, 0) AS delivered_orders,
       COALESCE(x.revenue, 0) AS revenue
FROM days AS d
LEFT JOIN daily AS x ON x.day = d.day
ORDER BY d.day;
```

The status filter lives inside `daily`. If you put it in a `WHERE` after a `LEFT JOIN`, a day that had only cancelled orders would vanish. `COUNT(*)` counts orders, including those with a lost bill.

## Testing / Reflection

Check an empty window, a window with no orders, a leap day, a year change and an order at `00:00`. Comparing text with `BETWEEN` across two midnights would count that last one twice.

Time complexity, with `d` days and `n` orders: one scan and a sort of orders, O(n log n), plus O(d log n) for the join. An index on `placed_at` would not help `date(placed_at)`, but a range condition could use it.

The same calendar idea works for hours, weeks or months: only the step and the stop condition change.
