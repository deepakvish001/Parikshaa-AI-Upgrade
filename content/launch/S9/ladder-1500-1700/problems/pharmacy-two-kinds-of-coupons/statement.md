You have to buy `n` medicines. Medicine `i` costs `p[i]` rupees. You have two kinds of coupons:

- `k` **flat** coupons. A flat coupon cuts `f` rupees from one medicine. A price never goes below `0`.
- `m` **half** coupons. A half coupon cuts `p[i] / 2` rupees (rounded down) from one medicine.

One medicine can take **at most one** coupon. You do not have to use every coupon.

**Find the smallest total amount you can pay.**

Write the function `smallestBill(p, k, m, f)` (in Python and C: `smallest_bill`) that returns this amount.
