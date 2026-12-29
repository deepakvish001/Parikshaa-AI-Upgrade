Every donor has a tag number. For two donors you take the **XOR** of their two tags.

A pair raises a warning when this XOR is **strictly larger than both** donor tags.

**Count the pairs of donors that raise the warning.** A pair is two different donors `i < j`, so two donors with the same tag are still two donors.

Write the function `countPairs(n, a)` (in Python and C: `count_pairs`) that returns this count.
