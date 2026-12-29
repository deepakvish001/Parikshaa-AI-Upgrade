`n` donors stand in a queue, and donor `i` holds a card with a code `g[i]`.

A **stretch** is one or more donors standing next to each other. From its cards, throw away cards in pairs of the same code, as long as you can. The cards left over are all different. The **score** of the stretch is the number of cards left.

**Find the sum of the scores of all stretches.**

Write the function `totalOdd(n, g)` (in Python and C: `total_odd`) that returns this sum.
