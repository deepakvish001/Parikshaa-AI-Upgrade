The pahalwans of the akhara do their morning run on a long straight road. At time `0`, pahalwan `i` is at position `pos[i]` metres and runs at the constant speed `speed[i]` metres per second. A negative speed means he runs towards smaller positions. Pahalwans can pass each other freely.

A photographer can fit all of them in one photo only when the distance between the frontmost and the rearmost pahalwan is **at most** `L` metres.

**Find the earliest time `t ≥ 0`, in seconds, at which one photo can hold them all.** The time does not have to be a whole number. If that never happens, the answer is `-1`.

Write the function `gatherTime(n, L, pos, speed)` (in Python and C: `gather_time`) that returns the time.
