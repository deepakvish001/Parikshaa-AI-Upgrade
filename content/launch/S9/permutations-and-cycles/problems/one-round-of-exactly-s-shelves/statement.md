A godown has `n` shelves. Each shelf has a tag: the tag of shelf `i` sends a courier robot to shelf `p[i]`, and the numbers `p[1..n]` are all different. A robot that starts on a shelf and follows the tags always comes back. The shelves it visits form a **round**.

A worker may swap the tags of any two shelves. The manager wants some round with **exactly** `s` shelves.

**Find the smallest number of swaps after which at least one round has exactly `s` shelves.**

Write the function `fewestSwaps(n, s, p)` (in Python and C: `fewest_swaps`) that returns this number.
