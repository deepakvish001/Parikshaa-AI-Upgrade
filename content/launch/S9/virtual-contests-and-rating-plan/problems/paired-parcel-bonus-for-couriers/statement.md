Give each parcel to one of its two allowed couriers so that as many couriers as possible get an even number.

- There are `n` couriers and `m` parcels.
- Parcel `j` must go to courier `a[j]` or courier `b[j]`, and no one else. You decide which, for every parcel.
- A courier gets a bonus if their number of parcels is **even**. A courier with 0 parcels also gets it.

**Find the largest number of couriers who get the bonus at the same time.**

Write the function `happyCouriers(n, m, a, b)` (in Python and C: `happy_couriers`).
