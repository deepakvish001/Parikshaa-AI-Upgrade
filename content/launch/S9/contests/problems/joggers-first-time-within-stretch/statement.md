At time `0`, runner `i` is at position `pos[i]` metres on a straight road and runs at the constant speed `speed[i]` metres per second. A negative speed means towards smaller positions. Runners can pass each other freely.

**Find the earliest time `t ≥ 0`, in seconds, at which the distance between the frontmost and the rearmost runner is at most `L` metres.**

- The time does not have to be a whole number.
- If that never happens, the answer is `-1`.

Write the function `gatherTime(n, L, pos, speed)` (in Python and C: `gather_time`) that returns the time.
