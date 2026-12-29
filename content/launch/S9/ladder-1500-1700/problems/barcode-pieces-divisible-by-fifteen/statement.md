You get a long string `s` of digits. A **piece** of it (some digits next to each other, in their order) is accepted if the number it spells is divisible by `15`. Leading zeros are fine, so `0` and `045` are accepted.

**Count the accepted pieces.** Pieces that start or end at different places are different, even if they look the same.

Write the function `countPieces(s)` (in Python and C: `count_pieces`) that returns this count.
