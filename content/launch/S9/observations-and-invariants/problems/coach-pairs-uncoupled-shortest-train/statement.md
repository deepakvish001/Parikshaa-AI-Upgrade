A train stands in the yard. It is a string `s`, one letter for each coach: `a`, `b` or `c`. The yard master can do two things, as many times as he likes, in any order:

- remove two **neighbouring** coaches that have the **same** letter (the train closes up);
- swap two neighbouring coaches if one is `a` and the other is `c`.

A `b` coach can never be swapped.

**Find the shortest train that can be reached. If several shortest trains can be reached, give the one that comes first in dictionary order.**

Write the function `shortestTrain(s)` (in Python and C: `shortest_train`) that returns this train.
