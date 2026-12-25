An athletics coach puts `n` cones in a ring. Cone `i` changes the stamina of a runner by `a[i]`: a positive number is a drink that adds stamina, a negative one is a hurdle that takes it away.

A runner picks a starting cone, begins with stamina `0`, and visits all `n` cones once in order; after cone `n` comes cone `1`. **On the way he may jump over at most one cone of his choice**, and that cone changes nothing. The round is finished if his stamina is **never below 0**.

**Count the starting cones from which he can finish the round.** He may choose a different cone to jump for each start, and he may jump the starting cone itself.

Write the function `goodStarts(n, a)` (in Python and C: `good_starts`) that returns this count.
