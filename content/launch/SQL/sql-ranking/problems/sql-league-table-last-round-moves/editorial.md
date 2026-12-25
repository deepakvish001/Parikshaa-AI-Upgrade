## Problem

**For every team, show its place before the latest round, its place now, and the places gained.**

## Understand The Problem

A place is not stored anywhere. We build the table twice: once without the latest round and once with it.

- A washout is worth 1 point to both sides.
- Teams level on points and wins share a place.
- A team with no match yet still has a row.

> **Note:** The latest round belongs to the league. A team that sat it out has the same points in both tables, but its place can still change.

**Why this example?** Every team plays twice, and one moves up while two slip, so the sign of `places_gained` is easy to check.

## Coming Up With The Solution

A match names two teams, so `UNION ALL` turns it into one row for each side. A `LEFT JOIN` from `teams` keeps those without matches.

Both totals come from the same rows. The current one counts everything. The earlier one counts a row only when `round_no` is below the latest round.

Now `RANK` runs twice over the same result with different ordering. Its gaps after a tie are exactly the league's rule.

The second tab computes each place as 1 plus the number of better teams.

## Writing The Solution

Four blocks: latest round, sides, totals, places. Subtract in the last step, earlier place minus current place.

[[code-tabs]]

## Testing / Reflection

Try a league with no matches, a single round, a washout and a team with a bye.

**Time complexity:** with `M` matches and `T` teams, joining and grouping is about `O(M log M)`, and placing is `O(T log T)`.

**Takeaway:** for movement, compute two standings over the same list of teams, then subtract.
