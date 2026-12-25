A hospital pharmacy will order tablets in strips of one size `s`, where `s` is any whole number of tablets from `1` upwards.

There are `n` patients, and patient `i` needs `a[i]` tablets. Strips are never cut or shared, so this patient gets the smallest number of whole strips that holds at least `a[i]` tablets. Extra tablets are wasted, but paid for.

Each strip costs `1` rupee for every tablet in it, plus `h` rupees for its packing.

**Find the strip size with the smallest total cost.** If several sizes give that cost, take the smallest size.

Write the function `bestStrip(n, h, a)` (in Python and C: `best_strip`) that returns the size and the total cost.
