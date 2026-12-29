There are `n` parcels, and parcel `i` weighs `w_i` grams. Each parcel goes to **Aman**, goes to **Bittu**, or **stays** behind.

Bittu's total weight must be **exactly** `d` grams more than Aman's total weight. A person may get no parcel at all, and the total is then `0`.

**Find the largest total weight the two can carry together while following the rule.** If the rule cannot be followed, the answer is `-1`.

Write the function `heaviestShare(n, w, d)` (in Python and C: `heaviest_share`) that returns this weight.
