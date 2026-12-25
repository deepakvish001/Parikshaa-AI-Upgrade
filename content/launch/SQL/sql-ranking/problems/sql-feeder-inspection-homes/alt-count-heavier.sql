SELECT m.area, m.meter_no, m.units
FROM meters AS m
WHERE m.units IS NOT NULL
  AND 5 * (SELECT COUNT(*) FROM meters AS h
           WHERE h.area = m.area AND h.units > m.units)
      < (SELECT COUNT(a.units) FROM meters AS a WHERE a.area = m.area)
ORDER BY m.area, m.units DESC, m.meter_no;
