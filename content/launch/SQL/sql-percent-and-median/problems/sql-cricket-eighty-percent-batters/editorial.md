## Problem

**For each team, list the smallest group of top scorers that reaches 80% of the runs, plus anyone level with the last one.**

## Understand The Problem

We need a running total down a sorted list, then a cut. The crossing player belongs inside the cut.

> **Note:** "Until you reach 80%" means a player is taken if the runs **before** him were still short of 80%.

## Coming Up With The Solution

**Why this example?** Falcons: 50, 30, 15, 5. After Asha we have 50, which is short, so Irfan is taken. Now it is 80 and we stop.

Ties change the list. With 40, 20, 20, 20 the target 80 is reached at the third player, but the fourth has the same total, so all four go in. No name order may decide that.

A window with `ORDER BY runs DESC` and no frame written uses `RANGE`, so tied players share one running total: exactly what we want. Subtract their combined runs to get the runs above that level.

## Writing The Solution

Add innings up first. Keep a level when `5 * (running - level_runs) < 4 * team_runs`, which is the 80% test in whole numbers. A team with 0 runs fails it by itself. The second tab computes "at or above" and "above" with subqueries.

[[code-tabs]]

## Testing / Reflection

Check ties at the line, a total just below 80%, one batter, and the same name in two teams.

**Time complexity:** grouping and one sort, `O(N log N)`; the subquery version is quadratic in players.

**Common mistakes:** `<= 80%` drops the crossing player; a `ROWS` frame splits ties.
