There are `n` people, numbered `1` to `n`, and `m` pairs of friends. Split all of them into `k` gangs, numbered `1` to `k`. A gang may be empty.

The rule: a person who has `d` friends may have **at most `d // k` of them in their own gang** (`d` divided by `k`, rounded down).

**Give a gang number to every person so that the rule holds for all of them.** It can be shown that this is always possible.

Write the function `makeGangs(n, k, edges)` (in Python and C: `make_gangs`) that returns the gang of each person.
