At a blood camp `n` donors stand in a queue. Donor `i` holds a card with a blood group code `g[i]`.

A nurse may take any **stretch** of the queue: one or more donors standing next to each other. She collects their cards and throws away cards in pairs of the same code, as long as she can. The cards left over are all different. The **score** of the stretch is the number of cards left.

**Find the sum of the scores of all stretches.**

Write the function `totalOdd(n, g)` (in Python and C: `total_odd`) that returns this sum.
