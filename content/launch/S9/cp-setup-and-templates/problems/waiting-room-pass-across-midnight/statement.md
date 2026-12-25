A station waiting room sells passes by the minute. A pass bought at clock time `b` is good for `d` minutes. A guard checks it at clock time `c`. The clock shows `HH:MM` from `00:00` to `23:59`. The check is never before the purchase, and it happens **less than 24 hours** after it.

So if `c` looks earlier than `b`, midnight has passed in between.

**For each check, print how many minutes are still left on the pass.** A pass used for exactly `d` minutes is still good and has `0` minutes left. If more than `d` minutes have passed, print `-1`.

Write the function `passLeft(cases)` (in Python and C: `pass_left`). Each case holds `b` and `c` as minutes after midnight, and `d`.
