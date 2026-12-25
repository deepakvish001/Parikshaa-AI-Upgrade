A parcel enters a sorting line with the code `s` printed on it. It passes `n` stamping stations, one after another. At station `i` the operator has set a lever to one of two sides:

- **add**: the code `x` becomes `(x + a_i)` modulo `2^30`;
- **mix**: the code `x` becomes `x XOR b_i`.

Every station applies exactly one of the two. The parcel left the line with the code `t`, but nobody wrote down how the levers were set.

**Count the lever settings that turn `s` into `t`.** Two settings are different if at least one station has its lever on a different side, even when both sides would give the same result there.

Write the function `countSettings(n, s, t, a, b)` (in Python and C: `count_settings`) that returns this count.
