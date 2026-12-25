WITH RECURSIVE o AS (
  SELECT category, dish, amount,
         CAST(strftime('%Y', ordered_on) AS INTEGER) * 12
           + CAST(strftime('%m', ordered_on) AS INTEGER) - 1 AS mi
  FROM orders
),
months(mi) AS (
  SELECT MIN(mi) FROM o
  UNION ALL
  SELECT mi + 1 FROM months WHERE mi < (SELECT MAX(mi) FROM o)
),
monthly AS (
  SELECT c.category, months.mi, c.first_mi,
         (SELECT COALESCE(SUM(amount), 0) FROM o WHERE o.category = c.category AND o.mi = months.mi) AS revenue
  FROM (SELECT category, MIN(mi) AS first_mi FROM o GROUP BY category) AS c
  JOIN months ON months.mi >= c.first_mi
),
changes AS (
  SELECT n.category, n.mi, n.revenue, p.revenue AS prev, n.revenue - p.revenue AS diff
  FROM monthly AS n
  LEFT JOIN monthly AS p ON p.category = n.category AND p.mi = n.mi - 1
)
SELECT printf('%04d-%02d', c.mi / 12, c.mi % 12 + 1) AS month, c.category, c.revenue,
       c.diff AS change_amount,
       CASE WHEN c.prev > 0 THEN ROUND(100.0 * c.diff / c.prev, 1) END AS growth_pct,
       (SELECT o.dish FROM o
        WHERE o.category = c.category AND o.mi IN (c.mi, c.mi - 1)
        GROUP BY o.dish
        HAVING SUM(CASE WHEN o.mi = c.mi THEN o.amount ELSE -o.amount END)
               * (CASE WHEN c.diff > 0 THEN 1 WHEN c.diff < 0 THEN -1 ELSE 0 END) > 0
        ORDER BY SUM(CASE WHEN o.mi = c.mi THEN o.amount ELSE -o.amount END)
                 * (CASE WHEN c.diff > 0 THEN 1 ELSE -1 END) DESC, o.dish
        LIMIT 1) AS driver
FROM changes AS c
ORDER BY c.category, c.mi;
