The station master has `n` coolies, numbered `1` to `n`. There are `m` pairs of friends. Friends who work together chat too much, so he splits all coolies into `k` gangs, numbered `1` to `k`. A gang may be empty.

The rule: a coolie who has `d` friends may have **at most `d // k` of them in his own gang** (`d` divided by `k`, rounded down).

**Give a gang number to every coolie so that the rule holds for all of them.** It can be shown that this is always possible.

Write the function `makeGangs(n, k, edges)` (in Python and C: `make_gangs`) that returns the gang of each coolie.
