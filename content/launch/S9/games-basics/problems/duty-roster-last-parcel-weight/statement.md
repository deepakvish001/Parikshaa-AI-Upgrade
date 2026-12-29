There are `n` parcels with weights `w`. `n - 1` of them are sent out one at a time, following a roster: a string of `n - 1` letters. At each step the player named by the next letter picks any one remaining parcel and sends it out.

Player `H` wants the parcel left at the end to be as heavy as possible. Player `L` wants it as light as possible. Both know the whole roster and play as well as they can.

You may change some letters `L` into `H` **before** the work starts. **For each of `q` targets `W`, find the fewest letters to change so that the parcel left at the end surely weighs at least `W`.** If no number of changes is enough, the answer is `-1`. The targets are independent.

Write the function `flipsNeeded(weights, roster, targets)` (in Python and C: `flips_needed`).
