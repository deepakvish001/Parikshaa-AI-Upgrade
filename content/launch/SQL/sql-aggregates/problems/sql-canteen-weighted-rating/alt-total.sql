SELECT CAST(TOTAL(votes) AS INTEGER) AS votes_counted,
       ROUND(TOTAL(stars * votes) / NULLIF(TOTAL(votes), 0), 2) AS weighted_rating
FROM dosa_taps
WHERE stars IS NOT NULL;
