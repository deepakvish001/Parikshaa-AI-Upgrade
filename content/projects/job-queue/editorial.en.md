## Look and mark in one breath

The first idea is two steps: find the best waiting job, then mark it as taken. Between the two the database answers somebody else. Five printers find the same bundle, five mark it, and it comes out five times.

A lock in your program closes that gap for one server. The database can close it for all of them. One `UPDATE` that contains the search, and gives the row back with `RETURNING`, is a single step: whoever comes second finds the job taken and gets the next one.

## A lease, not a gift

A printer without power sends no message. So a job is never given away, only lent for 30 seconds. If you hear nothing, it goes to somebody else.

This has a price, and it is best to say it aloud. A slow worker may still be printing when the next one begins. The queue cannot stop its hands, but it can refuse its report: `done` counts only from the one who holds the job now. That is why a job should be made so that doing it twice does little harm.

## Nobody has to wake up

You need no timer that ends leases. Write down `until`, and let every request first put away those that are over. After a restart that still works, because the time is in the table and not in a sleeping function. The same goes for the pause after a failure: it is only a moment from which the job may be taken.

## Why the pauses grow

If a printer is out of paper, trying again at once fails again, and a hundred jobs that do so keep everybody busy with nothing. 10, 20, 40, 80 seconds give the world time to mend itself.

Some jobs never mend. The bundle with the broken photo stops every printer that touches it. A try must therefore count when the job is *taken*, not when somebody reports a failure, for the worst jobs are those after which nobody reports. After five it goes to the dead list, where a person can look at it.

## State belongs in one place

Whatever you keep in memory is gone at a restart. Then a job is with a printer and the server knows nothing of it. With everything in one table, starting again needs no special code.
