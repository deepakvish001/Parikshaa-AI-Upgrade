Join groups of junctions with new tracks so that as few groups as possible remain, and print that number.

- `n` junctions and `m` tracks. Junctions that can reach each other by tracks form one **group**.
- Junction `i` has `q_i` spare switch ports.

You may lay any number of new tracks. A new track joins two junctions and **uses up one spare port at each end**. A port can be used once. A new track may start at any junction of a group, so one spare port anywhere in the group is enough to join it.

**Print the fewest possible number of groups.**

Write the function `fewestGroups(n, q, tracks)` (in Python and C: `fewest_groups`).
