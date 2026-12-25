For the sports day display, students stand on a ring of `n` places numbered `0` to `n - 1`. The flag bearer starts at place `x`.

The drill master has a list of `q` commands. There are two kinds:

- `1 k` (turn): a student at place `p` moves to place `(p + k) mod n`.
- `2 k` (cross): a student at place `p` moves to place `(k - p) mod n`.

Here `mod n` always gives a value from `0` to `n - 1`.

For practice, the drill master picks a **stretch** of commands `l, l + 1, …, r`, puts the flag bearer back at place `x`, and calls only those commands, in order. The stretch is good if the flag bearer is at place `x` again **after its last command**. What happens in the middle does not matter.

**Count the good stretches**, over all pairs `1 ≤ l ≤ r ≤ q`.

Write the function `homeStretches(n, x, type, k)` (in Python and C: `home_stretches`), where command `i` is `type[i] k[i]`.
