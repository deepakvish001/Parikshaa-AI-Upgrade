In a long jump final there are `n` athletes with bib numbers `1` to `n`. Athlete `i` already has a best jump `b[i]` and a second best jump `c[i]`, in centimetres. A value `0` means that there is no such jump.

Each athlete has one attempt left. Athlete `i` can jump any whole length from `0` to `m[i]` in it. A jump of `0` is a foul and changes nothing.

After all attempts, athletes are ranked by their best jump. If two have the same best, the larger second best wins. If both are the same, the smaller bib number wins.

**Find every athlete who can still win**, that is, who is ranked first for at least one possible set of final attempts.

Write the function `canStillWin(n, b, c, m)` (in Python and C: `can_still_win`) that returns their bib numbers in increasing order.
