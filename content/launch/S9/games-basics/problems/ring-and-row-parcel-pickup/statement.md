At the Pune godown, `n` parcels sit in numbered slots, one in each slot. The slots form either a straight line (`row`) or a circle (`ring`), where slot `n` is next to slot `1`.

Two couriers take turns. In one turn a courier picks up at least `1` and at most `k` parcels from **neighbouring slots**, with no empty slot between them. Empty slots stay empty; parcels never slide. The courier who picks up the last parcel wins.

**For each rack, say who wins if both play as well as they can.**

Write the function `pickWinner(n, k, shape)` (in Python and C: `pick_winner`).
