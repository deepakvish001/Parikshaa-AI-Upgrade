SELECT COALESCE(SUM(votes), 0) AS votes_counted,
       ROUND(SUM(stars * votes) * 1.0 / SUM(votes), 2) AS weighted_rating
FROM dosa_taps
WHERE stars IS NOT NULL;
