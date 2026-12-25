A rail region has `n` junctions and `m` tracks. Junctions that can reach each other by tracks form one **group**. The engineers may lay new tracks. Junction `i` has `q_i` spare switch ports. A new track joins two junctions and **uses up one spare port at each end**. A port can be used once.

**Lay any number of new tracks so that as few groups as possible remain. Print that number of groups.**

A new track may start at any junction of a group, so one spare port anywhere in the group is enough to join it.

Write the function `fewestGroups(n, q, tracks)` (in Python and C: `fewest_groups`).
