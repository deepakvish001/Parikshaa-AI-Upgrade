The monthly reports of a coaching centre. They are made from the register, a slow store that the whole centre uses.

The reports are made in `{{main}}`. **You change `{{main}}` and nothing else.**

## What people say

1. "The evening report takes for ever, and while it runs the machine at the gate stands still."
2. "At nine all ten teachers open the same report. Then nothing in the whole centre moves for minutes."
3. "I opened July, and then June. June shows the numbers of July."
4. "I corrected Aman's marks in the morning. In the evening the report still has the old ones."

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `GET /reports/:batch/:month`, a month like `2026-07` | `200`, `batch`, `month`, `average`, `students` | `404` `no_such_batch`, `503` `store_down` |
| `POST /marks/:batch` with `student` (an id), `day`, `marks` | `200`, `{}` | `404` `no_such_student` |

Each of the `students` has `name`, `present` (on how many days), `average` and `best`. An average is a whole number, and what stands after the point is cut off. The `average` of the report is that of all marks in the batch. Without any marks, `average` and `best` are `null`. Today's numbers are right: they must stay the same, in the same order.

The server itself answers `GET /store` with what the register has counted: `lists` (how often it gave the students of a batch), `reads` (all reads, those too) and `most` (the most reads at one time). `POST /store` begins the count anew, and with `down` it makes every read fail.

## Limits

1. A new report reads the list of students once, and then at most once for every 50 students begun. For 120 students that is 4 reads in all.
2. One report never has two reads at the same time.
3. If several people want the same report in one moment, it is made once.
4. A report that was made is kept, each month of each batch for itself. Asking again costs no read.
5. When marks were saved, the next one who asks gets the new numbers. Every other report stays kept.
6. An error is not kept: the next one who asks causes a new try.

## What you are given

| Call | What it does |
|---|---|
| `{{students}}` | The students of a batch, or nothing. One read |
| `{{day}}` | One student on one day. One read |
| `{{month}}` | All written days of a month for up to 50 students. One read |
| `{{save}}` | Writes down marks. Until it is done, others read the old ones |

A student without a written day is not in the rows of `month`.
