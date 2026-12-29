## Look and hold without a gap

The trap is between two lines: the one that looks whether a seat is free, and the one that makes the hold. In the starter the log stands between them, and the log waits for the disk. If you look first, then write the log, then hold, two requests can both look while the other is waiting. Both see a free seat.

So write the log first, and only then look. From the look to the hold nothing may wait. In Node that is enough: one piece of code runs at a time, and another request can come in only at an `await`. In Python each request has a thread, and the machine may switch threads between any two lines. There a lock goes around the look and the hold together.

## Let the clock end a hold

No timer is needed. A hold knows its own end, `until`. A seat is taken when some hold of it has `until` ahead of the clock you are given. Ask that question in one place and use it for the free list and for a new hold, and the two can never disagree. A timer would be a second truth: it can be late, and it is lost when the server restarts.

## Sold is not a long hold

After an hour the hold is over, but the seat is sold. If you mark a sale only on the hold, the clock takes it back. Keep the sold seats apart, in a set that the clock does not touch. When it changes, write it. When the server starts, read it.

Paying twice is what a phone does when the first answer got lost on the way. So look whether the hold was paid **before** you look whether it is over, and give the same answer again.

## With more than one server

All this holds in one process. With two servers each would have its own holds, and each would sell A1. Then the decision must move to one shared place: a database that takes only one row for a seat, or a store that writes a key only if it is not there.
