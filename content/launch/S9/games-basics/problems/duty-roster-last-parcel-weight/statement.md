A godown in Nagpur has `n` parcels with weights `w`. Exactly one parcel must stay for the night courier. The other `n - 1` are sent out one at a time, following a duty roster: a string of `n - 1` letters. At each step the supervisor named by the next letter picks any one remaining parcel and sends it out.

Supervisor `H` wants the parcel left at the end to be as heavy as possible. Supervisor `L` wants it as light as possible. Both know the whole roster and play as well as they can.

The office may change some letters `L` into `H` **before** the work starts. **For each of `q` targets `W`, find the fewest letters to change so that the parcel left at the end surely weighs at least `W`.** If no number of changes is enough, the answer is `-1`. The targets are independent.

Write the function `flipsNeeded(weights, roster, targets)` (in Python and C: `flips_needed`).
