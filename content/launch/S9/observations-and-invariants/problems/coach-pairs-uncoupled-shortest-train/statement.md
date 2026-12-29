You get a string `s` with the letters `a`, `b` or `c`. You can do two things, as many times as you like, in any order:

- remove two **neighbouring** letters that are the **same** (the string closes up);
- swap two neighbouring letters if one is `a` and the other is `c`.

A `b` can never be swapped.

**Find the shortest string that can be reached. If several shortest strings can be reached, give the one that comes first in dictionary order.**

Write the function `shortestTrain(s)` (in Python and C: `shortest_train`) that returns this string.
