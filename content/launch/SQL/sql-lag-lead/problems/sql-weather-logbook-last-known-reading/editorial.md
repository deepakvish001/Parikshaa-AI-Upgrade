## Problem

**Fill every blank temperature with the same station's latest earlier reading, and say which day it came from.**

## Understand The Problem

Every line stays. A line with a reading keeps it. A blank looks backwards, however far, but never forwards and never at another station.

> **Note:** SQLite has no option to make `LAG` or `LAST_VALUE` skip NULLs, so we build the blocks ourselves.

## Coming Up With The Solution

1. Readings 9, blank, blank, blank. **Why this example?** `LAG` looks only 1 line back and fails.
2. A blank on the very first day. **Why this example?** There is nothing to copy, so NULL must stay.

**A reading and the blanks after it form one block.** `COUNT(temp)` ignores NULL, so as a running count per station it rises only when a new reading appears:

| temp | 9 | NULL | NULL | 3 | NULL |
|---|---|---|---|---|---|
| run | 1 | 1 | 1 | 2 | 2 |

Partition by `station` and `run`: the block's first row is the reading, so `FIRST_VALUE` hands its `temp` and `day` to the rest. Block 0, before any reading, has a NULL first temperature; a `CASE` keeps `taken_on` NULL too.

## Writing The Solution

One CTE numbers the blocks, the outer query copies. The second tab searches backwards from each line instead.

[[code-tabs]]

## Testing / Reflection

On the first sample the run numbers are 1, 1, 2, 2, 3, so the blanks take 2 and 4.

**Time complexity:** two windows over data sorted by station and day, `O(N log N)`. The lookup version may walk back over a whole blank run for each line, `O(N·G)` for run length `G`.

**Common mistakes:** one-step `LAG`; a running `MAX`; forgetting `station` in the second partition.
