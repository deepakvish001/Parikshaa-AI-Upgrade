**Write the function `parade`** that prints dance troupes in parade order, each with its position in front.

It reads lines `village:troupe:marks` from standard input, in the order the troupes arrived. Names may contain spaces. Marks can be negative.

Print `position:village:troupe:marks`. Positions start at `1`.

- Villages go in byte order (capital letters before small letters, and a name before any longer name that starts with it).
- Inside one village, **higher marks** walk first.
- Troupes of the same village with equal marks keep the **order in which they arrived**. Their names do not matter.

The script around the function is written for you. It reads `n` and then calls `parade`.
