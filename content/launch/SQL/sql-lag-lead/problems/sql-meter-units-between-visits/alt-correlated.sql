SELECT r.meter_no, r.read_on, r.kwh,
       r.kwh - (SELECT p.kwh FROM readings p
                WHERE p.meter_no = r.meter_no AND p.kwh IS NOT NULL
                  AND (p.read_on, p.reading_id) < (r.read_on, r.reading_id)
                ORDER BY p.read_on DESC, p.reading_id DESC
                LIMIT 1) AS units
FROM readings r
WHERE r.kwh IS NOT NULL
ORDER BY r.meter_no, r.read_on, r.reading_id;
