A station cloakroom has `n` lockers in a row. Locker `i` shows the code `a[i]`, a non-negative integer.

The attendant has one button under every locker except the first and the last one. Pressing the button under locker `i` (`2 ≤ i ≤ n − 1`) changes its two neighbours:

- `a[i−1]` becomes `a[i−1] XOR a[i]`;
- `a[i+1]` becomes `a[i+1] XOR a[i]`.

Locker `i` itself keeps its code. `XOR` is the bitwise exclusive or. The buttons may be pressed any number of times, in any order.

**Count the different rows of codes that the lockers can show**, the starting row included. Two rows are different if some locker shows a different code. Give the count modulo `1000000007`.

Write the function `countRows(a)` (in Python and C: `count_rows`) that returns it.
