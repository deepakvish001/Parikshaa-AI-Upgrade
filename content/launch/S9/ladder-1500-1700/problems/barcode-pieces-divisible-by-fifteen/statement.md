A pharmacy label carries a long barcode `s` made of digits. The scanner accepts a **piece** of it (some digits next to each other, in their order) if the number it spells is divisible by `15`. Leading zeros are fine, so `0` and `045` are accepted.

**Count the pieces the scanner accepts.** Pieces that start or end at different places are different, even if they look the same.

Write the function `countPieces(s)` (in Python and C: `count_pieces`) that returns this count.
