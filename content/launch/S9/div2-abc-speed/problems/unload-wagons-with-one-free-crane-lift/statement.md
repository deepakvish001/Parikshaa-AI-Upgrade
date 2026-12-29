There are `n` loaded wagons, emptied one at a time. Wagon `i` takes `hours[i]` hours. It is charged `rate[i]` rupees for every hour from time `0` until it is empty.

A crane can lift away **exactly one** wagon at time `0`. It is free, takes no time, and that wagon is charged nothing.

**Choose the wagon for the crane and the order for the others, so that the total charge is as small as possible. Print that total.**

Write the function `smallestFine(n, hours, rate)` (in Python and C: `smallest_fine`) that returns it.
