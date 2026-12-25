A railway line has `n` stations. Station `i` is at kilometre `x_i`, and the kilometres strictly increase. A special train must halt at exactly `k` of these stations. The office has not decided which ones, so every set of `k` stations is one possible **timetable**.

A **leg** is the run between two halts that follow each other in the timetable. If a leg is **longer than** `L` kilometres, the train needs one water refill on it.

**Add up the number of refills over all timetables.** Print the sum modulo `1000000007`.

Write the function `totalRefills(n, k, L, x)` (in Python and C: `total_refills`).
