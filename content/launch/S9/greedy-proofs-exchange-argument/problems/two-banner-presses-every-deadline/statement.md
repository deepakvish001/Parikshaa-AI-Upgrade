You have `n` banners and two presses, **A** and **B**. Banner `i` takes `t` minutes on either press. It costs `x` rupees on press A and `y` rupees on press B.

Each press starts at minute `0` and prints one banner at a time, without stopping in the middle. Both presses can work at the same time. Banner `i` must be **completely printed by minute `d`**.

You choose the press for every banner, and the order on each press.

**Find the smallest total bill with which every banner is ready in time, or `-1` if it is impossible.**

Write the function `leastBill(t, d, x, y)` (in Python and C: `least_bill`).
