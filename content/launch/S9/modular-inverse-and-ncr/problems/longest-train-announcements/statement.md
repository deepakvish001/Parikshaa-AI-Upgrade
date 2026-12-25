`n` trains are due at a small station today. Train `i` has `a[i]` coaches. They arrive one by one **in a random order**, and every order is equally likely.

The announcer speaks only when the arriving train is **strictly longer than every train that came before it**. So he always speaks for the first train. When he speaks, he reads out the number of coaches of that train.

**Find the expected value of the sum of all the numbers he reads out.** Two trains with the same length are still two different trains.

The value is a fraction `P/Q`. Print `P * Q^(-1)` modulo 1000000007.

Write the function `announcedCoaches(n, a)` (in Python and C: `announced_coaches`) that returns this number.
