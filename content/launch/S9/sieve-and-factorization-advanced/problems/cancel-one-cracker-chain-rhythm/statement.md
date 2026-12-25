A Diwali show has `n` cracker chains, all lit at second `0`. Chain `i` bursts again every `a_i` seconds. The **big boom** is the first second after `0` at which all chains burst together. That second is the least common multiple (LCM) of all the `a_i`.

The show is too long. The organiser must cancel **exactly one** chain. Let `T` be the time of the big boom with all chains, and `T'` the time with the chosen chain removed.

**Choose the chain that makes `T / T'` as large as possible.** Print its number and that value `T / T'`. If several chains give the same largest value, choose the smallest number.

Write the function `dropOne(n, a)` (in Python and C: `drop_one`) that returns the chain number and the value.
