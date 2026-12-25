The speakers at Kalyan junction play `n` recorded messages in order: message `1`, then `2`, ..., then `n`, and then message `1` again, for ever. Message `i` lasts `len[i]` seconds. Seconds are numbered from `1`, and message `1` starts at second `1`.

You get `q` questions. A question `l r j` asks: **among the seconds `l, l+1, ..., r` (both ends included), during how many is message `j` playing?**

Write the function `loopSeconds(n, len, q, ask)` (in Python and C: `loop_seconds`) that returns the `q` answers in order.
