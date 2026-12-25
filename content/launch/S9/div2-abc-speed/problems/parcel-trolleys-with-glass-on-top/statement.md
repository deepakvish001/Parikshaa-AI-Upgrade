At the parcel office, `n` parcels wait in a fixed line. A porter loads them onto trolleys **in that order**: he fills one trolley, sends it away, and only then starts the next one.

Each trolley has two limits: the total weight on it is at most `W`, and it holds at most `c` parcels. Some parcels contain glass. Nothing may be loaded on a trolley after a glass parcel, so a glass parcel is always the last one on its trolley.

**Find the smallest number of trolleys needed for all the parcels.** If some parcel cannot go on any trolley, the answer is `-1`.

Write the function `trolleysNeeded(W, c, weight, glass)` (in Python and C: `trolleys_needed`), where `glass[i]` is `1` for a glass parcel and `0` otherwise.
