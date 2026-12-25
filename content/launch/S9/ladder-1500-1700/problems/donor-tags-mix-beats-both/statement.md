A blood camp gives every donor a tag number. To label a shared test tube of two donors, the lab writes the **XOR** of their two tags on it.

The software has a fault: it prints a warning when the tube label is **strictly larger than both** donor tags.

**Count the pairs of donors that raise the warning.** A pair is two different donors `i < j`, so two donors with the same tag are still two donors.

Write the function `countPairs(n, a)` (in Python and C: `count_pairs`) that returns this count.
