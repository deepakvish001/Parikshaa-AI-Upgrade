At a Durga Puja pandal there are `n` acts. Act `i` is on stage from second `l` to second `r`, both included. Many acts can be on stage at once. One photo taken at a whole second shows every act that is on stage at that second.

There are also `m` aarti breaks. A break runs from second `a` to second `b`, both included, and **no photo may be taken during any break**. Acts still go on during a break. Breaks may overlap or touch each other.

**Find the fewest photos so that every act is in at least one of them.** If some act can never be photographed, the answer is `-1`.

Write the function `fewestPhotos(l, r, a, b)` (in Python and C: `fewest_photos`).
