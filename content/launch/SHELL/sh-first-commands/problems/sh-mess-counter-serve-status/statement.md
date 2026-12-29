**Write the function `serve NAME`** that prints one line about a student and returns a status.

Two commands are ready for you. Both print nothing:

- `resident NAME` succeeds (status 0) when `NAME` lives in the hostel, and fails otherwise,
- `paid NAME` succeeds when `NAME` is on the list of paid fees, and fails otherwise.

The paid list is old: it may still hold names of students who have left.

- not a resident: print `NAME: not a resident`, return `2`,
- a resident who has not paid: print `NAME: pay first`, return `1`,
- a resident who has paid: print `NAME: served`, return `0`.

The script calls `serve` once for each student. After each call it prints `code: C` with your status. At the end it prints `plates: P`, the number of calls that returned `0`. A name may hold spaces.
