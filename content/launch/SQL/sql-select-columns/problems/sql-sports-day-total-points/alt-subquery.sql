SELECT student, two_events + relay AS total_points
FROM (SELECT student, sprint + jump AS two_events, relay FROM results);
