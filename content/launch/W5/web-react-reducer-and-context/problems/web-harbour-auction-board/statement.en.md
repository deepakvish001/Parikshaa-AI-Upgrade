At the harbour, fish is sold lot by lot. The page takes every bid, and one click draws all its parts again. **Change `auction.tsx`** so that the auction is right and only the parts that need it are drawn. Keep the three exported names; the other files are fixed.

**The rules.** A bid counts only if

- the lot is open,
- it is at least the `start` price, or later the highest bid plus the `step`,
- the buyer is not the one who leads already.

A closed lot stays as it is. A bid that does not count changes nothing.

**The draws.** Press **Mark** on the draw bench, do one thing, and it says how often each part was drawn since then.

- A bid or a closing: **Controls** `0 times`. They only send, and do not show the lots.
- **Ring the bell** draws the page around: **Board**, **Total** and **Controls** `0 times`.
- A bid that does not count, or closing a closed lot: all three `0 times`.

Submit does not pass with a type error.

**Example.** Meena bids `3000` for Pomfret: the board says `₹3,000` and `Meena leads, next from ₹3,100`. Salim's `3050` changes nothing, their `3100` leads. After **Close the lot** it says `Sold to Salim`, and `₹3,100` is sold today.
