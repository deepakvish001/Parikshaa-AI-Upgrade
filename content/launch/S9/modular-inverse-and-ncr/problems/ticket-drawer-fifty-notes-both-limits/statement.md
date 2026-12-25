A platform ticket costs ₹50. `a` people in the queue pay with a ₹50 note. `b` people pay with a ₹100 note and must get one ₹50 note back.

The clerk keeps ₹50 notes in one drawer, and ₹100 notes go into a separate box. The drawer starts with `s` notes and has room for at most `c`. A ₹50 payer adds one note to the drawer. A ₹100 payer takes one note out. The queue **gets stuck** if a ₹100 payer arrives while the drawer has no ₹50 note, or a ₹50 payer arrives while the drawer is full.

People who pay with the same note look alike, so a queue is just the order of the ₹50 and ₹100 payments.

**Count the queues that never get stuck.** Print the count modulo `1000000007`.

Write the function `countQueues(a, b, s, c)` (in Python and C: `count_queues`).
