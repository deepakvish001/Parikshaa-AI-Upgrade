There are `n` athletes with bib numbers `1` to `n`. Athlete `i` has a best jump `b[i]` and a second best jump `c[i]`, in centimetres; `0` means there is no such jump.

Each has one attempt left, in which athlete `i` can jump any whole length from `0` to `m[i]`. A jump of `0` is a foul and changes nothing.

Ranking is by best jump. If two have the same best, the larger second best wins. If both are the same, the smaller bib number wins.

**Find every athlete who can still win**, that is, who is ranked first for at least one possible set of final attempts.

Write the function `canStillWin(n, b, c, m)` (in Python and C: `can_still_win`) that returns their bib numbers in increasing order.
