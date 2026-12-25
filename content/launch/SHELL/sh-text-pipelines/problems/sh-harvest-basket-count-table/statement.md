In a mango orchard a scanner writes the line `picker tag` for a basket: the name of the picker and that picker's own tag number for the basket. The scanner often reads a basket **more than once**, and then the same line appears again. Two different pickers may use the same tag number, and those are different baskets.

The owner wants to know how many pickers brought 1 basket, how many brought 2, and so on.

**Write the function `tally`.** It reads the lines from standard input. For every basket count `c` that at least one picker has, print `c p`, where `p` is the number of pickers with exactly `c` different baskets.

Print the line with the largest `p` first. For equal `p`, the smaller `c` comes first.

The script around the function is written for you. It reads `n` and then calls `tally`.
