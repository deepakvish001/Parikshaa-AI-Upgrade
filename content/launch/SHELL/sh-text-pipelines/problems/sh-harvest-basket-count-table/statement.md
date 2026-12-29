**Write the function `tally`** that finds how many pickers brought 1 basket, how many brought 2, and so on.

It reads lines `picker tag` from standard input: a picker's name and that picker's own tag number for a basket. A basket is often read **more than once**, so the same line appears again. Two pickers may use the same tag number; those are different baskets.

For every basket count `c` that at least one picker has, print `c p`, where `p` is the number of pickers with exactly `c` different baskets.

Print the line with the largest `p` first. For equal `p`, the smaller `c` comes first.

The script around the function is written for you. It reads `n` and then calls `tally`.
