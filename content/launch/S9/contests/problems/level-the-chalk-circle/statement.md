`n` defenders stand in a circle, numbered `1` to `n`; defender `n` stands next to defender `1`. Defender `i` starts with `a_i` pieces of chalk.

In one **move** you pick any defender. He loses `2` pieces, and each of his two neighbours gets `1`. A count may go below zero. You may make any number of moves.

Before the first move, you may give new pieces to any defenders you like.

**Find the smallest number of new pieces so that, after some moves, every defender has the same count.**

Write the function `fewestAdded(n, a)` (in Python and C: `fewest_added`).
