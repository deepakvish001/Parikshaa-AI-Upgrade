A very long platform has marks painted on it at every whole position, negative ones too. There are `n` crowds of coolies. Crowd `i` has `c[i]` coolies, all standing on the mark at position `x[i]`.

While some mark has **two or more** coolies on it, the whistle picks such a mark and two of its coolies move: **one steps one mark to the left and the other one mark to the right**.

It is known that this always stops, and that the final places do not depend on the order of the steps.

**Find the marks that have a coolie at the end.** Report them as runs: a run `l r` means that every mark from `l` to `r` has a coolie, and the marks `l - 1` and `r + 1` have none.

Write the function `settleMarks(x, c)` (in Python and C: `settle_marks`) that returns the runs from left to right as one flat list `l1, r1, l2, r2, ...`.
