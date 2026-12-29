Place one spare rider so that the longest unbroken time with at least `k` riders is as long as possible.

- Rider `i` is present from minute `l_i` up to minute `r_i` (`r_i - l_i` minutes). One leaving at the minute another arrives does not break the service.
- The express service runs only while **at least `k` riders** are present.
- The spare rider works exactly `d` minutes in a row, starting at any whole minute, even before the first shift or after the last. Other shifts cannot change.

**Choose the spare's start to maximise the longest unbroken service, and find that length.**

Write the function `longestRun(shifts, k, d)` (in Python and C: `longest_run`) that returns this length in minutes.
