Two goods trains stand side by side in Mughalsarai yard. Both start at the same wall, at distance `0`. Train A has `n` wagons with lengths `a[0], a[1], ...` in order from the wall. Train B has `m` wagons with lengths `b[0], b[1], ...`.

A **joint** is the point between two neighbouring wagons of one train. The wall and the far end of a train are not joints. Coolies can lay a gangway only at a distance where **both** trains have a joint.

**Find the number of gangway spots, and the longest walk between two neighbouring points where the points are the wall and all the spots.** The part after the last spot does not count.

Write the function `gangwaySpots(n, m, a, b)` (in Python and C: `gangway_spots`) that returns these two numbers.
