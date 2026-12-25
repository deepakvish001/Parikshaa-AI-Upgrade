A godown corridor leads from position `0` to the dock at position `L`. A porter walks 1 metre per minute. There are `n` doors in the corridor. Door `i` stands at position `p_i` and is **shut from minute `a_i` up to minute `b_i`**. A porter who reaches it at a minute `t` with `a_i ≤ t < b_i` waits until minute `b_i` and then walks on. At any other minute, including `b_i`, the porter walks straight through.

There are `q` porters. Porter `j` starts at position `0` at minute `s_j`. Porters do not block each other.

**For every porter, find the minute at which they reach the dock.**

Write the function `arrivals(L, doors, starts)` that returns the minutes in the order of `starts`.
