You must move `n` crates on carts. A cart carries **at most two crates**, and their total weight must not be more than `W`.

Some crates are **sealed**. **Two sealed crates may never ride on the same cart.** A sealed crate may share a cart with a normal one, and two normal crates may share.

**Find the smallest number of carts needed to move all crates.** Each crate alone is never heavier than `W`.

Write the function `fewestCarts(W, w, sealed)` (in Python and C: `fewest_carts`) that returns this number.
