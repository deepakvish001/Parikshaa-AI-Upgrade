One doctor sees `n` patients in the order given. Patient `i` arrives at minute `a` and needs `d` minutes. The arrival times never decrease along the list.

The doctor starts with a patient as soon as the patient has arrived and the one before is done. He goes home when the last patient is done.

You must send **exactly one** patient to another clinic. That patient does not come at all.

**Find the earliest minute the doctor can go home, and which patient to send away.** If several choices give that minute, take the smallest patient number.

Write the function `earliestClose(n, a, d)` (in Python and C: `earliest_close`) that returns the minute and the patient number (from 1).
