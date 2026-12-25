A luggage trolley stands on a long platform. Marks on the platform are whole numbers, growing to the east; they can be negative. The trolley starts at mark `x`.

It moves once every second, for `n` seconds. In second `i` (for `i = 1, 2, ..., n`) it looks at the mark under it. If the mark is **even**, it rolls `i·i` marks to the **east**. If the mark is **odd**, it rolls `i·i` marks to the **west**.

**Find the mark where it stands after `n` seconds.** There are `t` trolleys to answer for.

Write the function `trolleyMark(x, n)` (in Python and C: `trolley_mark`) that returns this mark.
