There are `n` trains, and train `i` has `a[i]` coaches. They arrive one by one **in a random order**, and every order is equally likely.

A train is announced only when it is **strictly longer than every train that came before it**. So the first train is always announced, and its number of coaches is read out.

**Find the expected value of the sum of all the numbers read out.** Two trains with the same length are still two different trains.

The value is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007.

Write the function `announcedCoaches(n, a)` (in Python and C: `announced_coaches`) that returns this number.
