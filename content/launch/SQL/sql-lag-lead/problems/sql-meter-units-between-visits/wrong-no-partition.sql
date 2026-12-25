SELECT meter_no, read_on, kwh,
       kwh - LAG(kwh) OVER (ORDER BY meter_no, read_on, reading_id) AS units
FROM readings
WHERE kwh IS NOT NULL
ORDER BY meter_no, read_on, reading_id;
