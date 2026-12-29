A code starts as `s`. It passes `n` stations, one after another. At station `i` exactly one of two operations is applied:

- **add**: the code `x` becomes `(x + a_i)` modulo `2^30`;
- **mix**: the code `x` becomes `x XOR b_i`.

At the end the code is `t`, but the choices are not known.

**Count the choice settings that turn `s` into `t`.** Two settings are different if at least one station uses a different operation, even when both would give the same result there.

Write the function `countSettings(n, s, t, a, b)` (in Python and C: `count_settings`) that returns this count.
