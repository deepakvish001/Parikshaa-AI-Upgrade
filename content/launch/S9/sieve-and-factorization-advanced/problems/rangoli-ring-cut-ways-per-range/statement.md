A rangoli artist has `n` stencils in a row. Stencil `i` repeats its pattern every `a_i` dots.

For an order he uses the stencils `l, l+1, ..., r` together on one circular ring of dots. He takes the **smallest ring** that every one of these patterns goes around a whole number of times: its length is `M = lcm(a_l, ..., a_r)`.

He then wants to cut the ring into equal arcs, each with a whole number of dots. The number of ways to choose the arc length is the **number of divisors of `M`**.

**For each of `q` orders, find that number of ways.** It can be huge, so print it modulo `1000000007`.

Write the function `ringWays(n, a, q, l, r)` (in Python and C: `ring_ways`) that returns the `q` answers in order.
