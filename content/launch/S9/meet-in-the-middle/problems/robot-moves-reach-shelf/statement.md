A warehouse robot starts at the point `(0, 0)` of the floor. It has a list of `n` moves. Move `i` has length `d_i`, and for each move the operator picks **one of four directions**:

- north: `y` grows by `d_i`;
- south: `y` falls by `d_i`;
- east: `x` grows by `d_i`;
- west: `x` falls by `d_i`.

The robot performs all `n` moves, in the given order. A **plan** is the list of the `n` directions.

**Count the plans after which the robot stands exactly on the shelf at `(X, Y)`.** Two plans are different if some move gets a different direction.

Write the function `countPlans(n, X, Y, d)` (in Python and C: `count_plans`) that returns this count.
