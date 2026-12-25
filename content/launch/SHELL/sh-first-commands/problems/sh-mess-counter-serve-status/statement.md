At the mess counter every student says their name. Two commands are ready for you:

- `resident NAME` succeeds (status 0) when `NAME` lives in the hostel, and fails otherwise,
- `paid NAME` succeeds when `NAME` is on the list of paid fees, and fails otherwise.

Both print nothing. The paid list is old: it may still hold names of students who have left.

**Write the function `serve NAME`.** It prints one line and returns a status:

- not a resident: print `NAME: not a resident`, return `2`,
- a resident who has not paid: print `NAME: pay first`, return `1`,
- a resident who has paid: print `NAME: served`, return `0`.

The script calls `serve` once for each student. After each call it prints `code: C` with your status. At the end it prints `plates: P`, the number of calls that returned `0`. A name may hold spaces.
