Dance troupes register for the Holi parade, one line each, in the order they arrive: `village:troupe:marks`. A village or troupe name may contain spaces. The marks can be negative because of penalties.

**Write the function `parade`.** It reads these lines from standard input and prints them in parade order, each with its position in front: `position:village:troupe:marks`. Positions start at `1`.

- Villages go in byte order (capital letters before small letters, and a name before any longer name that starts with it).
- Inside one village, **higher marks** walk first.
- Troupes of the same village with equal marks keep the **order in which they arrived**. Their names do not matter.

The script around the function is written for you. It reads `n` and then calls `parade`.
