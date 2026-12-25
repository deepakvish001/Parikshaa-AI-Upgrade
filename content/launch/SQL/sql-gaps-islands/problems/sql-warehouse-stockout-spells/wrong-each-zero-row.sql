WITH seen AS (
  SELECT s.item_id, s.counted_on, s.closing_qty <= 0 AS is_out, r.report_date,
         LAG(s.closing_qty <= 0, 1, 0) OVER (PARTITION BY s.item_id ORDER BY s.counted_on) AS was_out
  FROM stock_counts s
  JOIN report r ON s.counted_on <= r.report_date
  WHERE s.closing_qty IS NOT NULL
),
changes AS (
  SELECT item_id, counted_on, is_out, report_date,
         LEAD(CASE WHEN is_out = 0 THEN counted_on END) OVER (PARTITION BY item_id ORDER BY counted_on) AS next_change
  FROM seen
  WHERE is_out = 1 OR was_out = 1
)
SELECT c.item_id, i.name, c.counted_on AS out_from, c.next_change AS restocked_on,
       CAST(CASE WHEN c.next_change IS NULL THEN julianday(c.report_date) - julianday(c.counted_on) + 1
                 ELSE julianday(c.next_change) - julianday(c.counted_on) END AS INTEGER) AS days_out
FROM changes c
JOIN items i ON i.item_id = c.item_id
WHERE c.is_out = 1
ORDER BY c.item_id, c.counted_on;
