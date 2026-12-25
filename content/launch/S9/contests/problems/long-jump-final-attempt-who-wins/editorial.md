## Problem

**List the athletes who can still be ranked first after one more attempt each.**

```text
Input         Output
4             2
720 700 760   1 2
750 710 700
690 680 740
710 0 745
```

Bib 2 leads with best 750. Bib 1 can reach 760, so it can win. Bibs 3 and 4 cannot reach 750.

## Understand The Problem

- A foul changes nothing, so every other athlete can be kept as they are.
- A longer last jump never makes an athlete's rank worse.
- The ranking looks at two numbers and then the bib.

> **Note:** So for each athlete there is only one case to check.

## Coming Up With The Solution

### Example 1: a short jump that still matters

Bib 1 has 800 and 500 and cannot jump. Bib 2 has 800 and 400 and can jump up to 600. Its best stays 800, but its second best can become 600. The pair 800, 600 beats 800, 500, so bib 2 can win.

**Why this example?** The last jump is shorter than the best, and it still decides the winner.

### Brute force

Try every length for every athlete and sort the table each time. With 100000 athletes this is far too slow.

### Optimal

Find the current leader by comparing best, then second best, then bib. To test an athlete, let everybody else foul and let this athlete jump its maximum `m`. If `m` is at least its best, the new pair is `(m, best)`. Otherwise it is `(best, max(second, m))`. The athlete wins if it is the leader already, or its new pair is larger than the leader's, or equal with a smaller bib.

## Writing The Solution

Read the input, call `canStillWin`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:long-jump-final-attempt-who-wi-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the old second best when the last jump is below the best.

**To ask whether one player can win, give that player the best case and everybody else the worst.**
