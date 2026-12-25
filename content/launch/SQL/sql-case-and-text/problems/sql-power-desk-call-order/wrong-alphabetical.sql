SELECT bill_id, consumer_no, status, amount FROM bills
ORDER BY status IS NULL, status, amount DESC, bill_id;
