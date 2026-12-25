SELECT bill_id, consumer_no, status, amount
FROM bills
ORDER BY CASE status
           WHEN 'disconnect' THEN 1
           WHEN 'overdue' THEN 2
           WHEN 'due' THEN 3
           WHEN 'paid' THEN 4
           ELSE 5
         END,
         amount DESC,
         bill_id;
