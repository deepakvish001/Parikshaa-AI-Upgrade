A product has `n` parts that form a tree. Part `1` is the whole product. Every other part `i` goes directly into part `p`, its parent.

To make a part, **all the parts that go into it must be finished and lying on the floor**. Then the new part is assembled next to them and needs `s` square feet. When it is done, its child parts are used up, and only the new part stays on the floor. A part with no children just needs its own `s` square feet.

One thing is done at a time: **once you start the work for some part and everything below it, you finish all of it before starting a sibling.** You choose the order of the siblings.

**Find the smallest floor area that is enough for the whole work:** the largest area in use at any moment, under the best order.

Write the function `leastFloor(parent, s)` (in Python and C: `least_floor`).
