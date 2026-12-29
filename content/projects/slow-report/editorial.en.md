## Count before you mend

"Slow" is a feeling, "3,721 reads" is a fact. That is what the evening report cost: one read for the list, and one for each of 120 students on each of 31 days. The old code ran the students side by side, so it felt faster than it was, and it paid for that with 120 reads at one time. More at once does not make work smaller. It only moves the waiting to everybody else.

## Ask one question for many

One question inside a loop is the most common reason for a slow page. Look for the call that takes a list. Here it takes 50 students and a whole month, so 3,720 questions become 3.

The trap is on the way back. The rows come in one pile, and a student who never came has no row in it. If you build the report from the rows, that student disappears, and nobody notices until the parents call. Start from the list of students, give each an empty place, and sort the rows into the places.

## Keep the promise, not the result

If you keep a report only when it is ready, ten people who come in the first moment all find nothing, and all ten begin. Keep the **promise** of the report at once, before the first wait. The second one finds it and waits for the same work. In Python a future does this, with a lock around the look and the change.

A promise can also break. If the store was down for a second and you keep that answer, the report is broken until the next restart. Throw errors away.

## What a cache may remember

A cache has two questions to answer. **Is this the same thing?** The key must name everything the answer depends on: batch and month. **Is it still true?** Whoever changes the marks knows which report they stand in, so that one is thrown out, and only that one.

The moment matters. Throw it out before the write, and somebody who asks meanwhile reads the old marks and puts them back, for good. So write first, then throw out. A time limit on top is a good safety net, but alone it only says how long you are willing to be wrong.
