At a station, a water tanker reaches the platform at minute `s1` and then every `p1` minutes: `s1`, `s1 + p1`, `s1 + 2·p1`, and so on. A cleaning crew reaches it at minute `s2` and then every `p2` minutes. Neither comes before its first minute.

**Find the first minute at which both arrive together.** If that never happens, print `-1`. There are many stations to answer, each on its own.

Write the function `firstTogether(s1, p1, s2, p2)` (in Python and C: `first_together`) for one station.
