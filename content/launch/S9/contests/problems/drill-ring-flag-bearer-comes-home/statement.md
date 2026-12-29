A ring has `n` places numbered `0` to `n - 1`, and a marker starts at place `x`. There is a list of `q` commands of two kinds:

- `1 k` (turn): from place `p` it moves to place `(p + k) mod n`.
- `2 k` (cross): from place `p` it moves to place `(k - p) mod n`.

Here `mod n` always gives a value from `0` to `n - 1`.

A **stretch** is the commands `l, l + 1, …, r`. Put the marker back at place `x` and apply only those commands, in order. The stretch is good if the marker is at place `x` again **after its last command**. What happens in the middle does not matter.

**Count the good stretches**, over all pairs `1 ≤ l ≤ r ≤ q`.

Write the function `homeStretches(n, x, type, k)` (in Python and C: `home_stretches`), where command `i` is `type[i] k[i]`.
