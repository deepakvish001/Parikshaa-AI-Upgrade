Navratri is near, and Farhan has to get `n` banners printed. There are two presses in the lane, **A** and **B**. Banner `i` takes `t` minutes on either press. It costs `x` rupees on press A and `y` rupees on press B.

Each press starts at minute `0` and prints one banner at a time, without stopping it in the middle. Both presses can work at the same time. Banner `i` must be **completely printed by minute `d`**.

For every banner you choose its press, and on each press you choose the sequence.

**Find the smallest total bill with which every banner is ready in time, or `-1` if it is impossible.**

Write the function `leastBill(t, d, x, y)` (in Python and C: `least_bill`).
