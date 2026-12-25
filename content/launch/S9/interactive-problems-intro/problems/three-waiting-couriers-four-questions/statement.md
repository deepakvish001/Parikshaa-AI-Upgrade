A godown corridor has doors `1` to `n` in a straight line. **Three couriers wait at three different doors.** You do not know which.

`nearest(x)` tells you the distance from door `x` to the closest courier, that is, the smallest value of `|x - door|` over the three.

**Find all three doors.** You may call `nearest` at most `4` times; a fifth call, or a door outside `1..n`, prints `Too many questions` and stops the program.

Write the function `findCouriers(n)` (in Python and C: `find_couriers`) that returns the three doors in increasing order.
