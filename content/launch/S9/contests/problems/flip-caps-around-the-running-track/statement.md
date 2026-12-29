`n` athletes stand in a ring, and athlete `i` holds a card with the number `a[i]`, which may be negative. All caps are blue at the start. With a blue cap the card counts as `a[i]`; with a red cap it counts as `-a[i]`.

In one move you pick `k` athletes standing next to each other on the ring, and **each of these `k` changes the colour of his cap**. After athlete `n` comes athlete `1` again. You may move any number of times, also zero.

**Find the largest total the cards can count to.**

Write the function `bestScore(n, k, a)` (in Python and C: `best_score`).
