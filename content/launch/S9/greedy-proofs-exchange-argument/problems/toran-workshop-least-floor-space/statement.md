Sana's family makes one giant toran for Diwali. It has `n` parts that form a tree. Part `1` is the whole toran. Every other part `i` goes directly into part `p`, its parent.

To make a part, **all the parts that go into it must be finished and lying on the floor**. Then the new part is assembled next to them and needs `s` square feet. When it is done, its child parts have been used up, and only the new part stays on the floor. A part with no children just needs its own `s` square feet.

Sana does one thing at a time and cannot do a part halfway: **once she starts the work for some part and everything below it, she finishes all of it before starting a sibling.** She chooses the sequence of the siblings.

**Find the smallest floor area that is enough for the whole work.** That is the largest area in use at any moment, under the best sequence.

Write the function `leastFloor(parent, s)` (in Python and C: `least_floor`).
