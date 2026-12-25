WITH urgency(status, place) AS (
  VALUES ('disconnect', 1), ('overdue', 2), ('due', 3), ('paid', 4)
)
SELECT b.bill_id, b.consumer_no, b.status, b.amount
FROM bills AS b
LEFT JOIN urgency AS u ON u.status = b.status
ORDER BY COALESCE(u.place, 5), b.amount DESC, b.bill_id;
