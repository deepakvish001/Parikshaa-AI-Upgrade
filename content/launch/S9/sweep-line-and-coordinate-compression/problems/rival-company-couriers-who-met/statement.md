Count the pairs of couriers from different companies who are inside together.

- There are `n` couriers. Courier `i` works for company `c_i` and is inside from minute `l_i` up to minute `r_i`.
- Two couriers **meet** if there is at least 1 minute when both are inside. One leaving at minute `t` does not meet one entering at minute `t`.

**Count the meeting pairs from different companies.** Each pair is counted once.

Write the function `rivalPairs(visits)` (in Python and C: `rival_pairs`).
