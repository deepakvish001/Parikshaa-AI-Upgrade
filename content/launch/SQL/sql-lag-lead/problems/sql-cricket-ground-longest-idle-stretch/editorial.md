## Problem

**For every ground, find the longest run of season days without a match, with its first and last day.**

## Understand The Problem

Stretches can touch the season's ends, outside fixtures do not count, and unused grounds are quiet all season.

> **Note:** For any "longest gap" question, ask about the time before the first event and after the last one.

## Coming Up With The Solution

1. Matches on 3, 8, 21 and 28 November. **Why this example?** The longest gap is inside: 9 to 20.
2. Matches only from 20 November. **Why this example?** The answer, 1 to 19, has no match on its left.

**Add a pretend match the day before the season and another the day after it.** Now every quiet stretch sits between two neighbouring marks, and `LEAD` fetches the right-hand one. Its length is the day difference minus 1. The stretch runs from the day after the left mark to the day before the right mark.

Two matches on one day give a length of -1; it wins only if nothing is free, so we lift it to 0 and show NULL dates.

## Writing The Solution

Build the marks with `UNION ALL`, starting from `grounds` so that unused grounds survive. Rank the gaps by length, then date. The second tab groups free days instead.

[[code-tabs]]

## Testing / Reflection

Old Fort in the first sample has marks 31 October, 6, 22 and 1 December, giving 5, 15 and 8 free days; 15 wins, 7 to 21 November.

**Time complexity:** with `M` matches and `G` grounds, sorting the marks is `O((M + 2G) log(M + 2G))`. The calendar version costs `O(G·D)` rows for `D` season days.

**Common mistakes:** ignoring the edges; marks on the season days themselves; counting outside fixtures; losing unused grounds.
