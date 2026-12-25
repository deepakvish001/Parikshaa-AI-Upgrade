A kho-kho team knows some of 30 moves, numbered `0` to `29`. For each player you get one number: bit `b` of it is `1` if the player knows move `b`.

The coach wants **all players to know exactly the same set of moves**. She can do two things:

- **Teach** one move to one player. This costs `1`.
- **Drop** one move from the team's playbook. Then no player uses it any more. This costs `p`, however many players knew it.

**Find the smallest total cost.**

Write the function `minEffort(moves, p)` (in Python and C: `min_effort`) that returns this cost.
