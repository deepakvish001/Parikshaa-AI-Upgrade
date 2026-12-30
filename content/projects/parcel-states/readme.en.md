The tracking page of a small courier. Hand scanners send what they saw, often late, and the page of a parcel shows its road.

The server, the table of states and the book of scans are written. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Right answer | Wrong answer |
|---|---|---|
| `POST /scans` with `scan`, `parcel`, `state`, `place`, `at` | `200`, `parcel`, `state`: the state of the parcel, with this scan in | `400` `no_such_state` |
| `GET /parcels/:id` | `200`, `parcel`, `state`, `history`, `refused` | `404` `no_such_parcel` |

`scan` is the id of the scan. `at` is when it was made, always written like `"2026-07-20 09:05"`.

| State | May be followed by |
|---|---|
| `booked`, the first of all | `picked_up`, `cancelled` |
| `picked_up` | `at_hub` |
| `at_hub` | `at_hub`, `out_for_delivery` |
| `out_for_delivery` | `delivered`, `not_home` |
| `not_home` | `out_for_delivery`, `returned` |
| `delivered` | `returned` |
| `returned`, `cancelled` | nothing |

## Rules

1. The road of a parcel follows its scans in the order of `at`, not in the order in which they came to us. Two scans with the same `at` stand in the order in which they came.
2. Along the road each scan is held against the state the parcel is in by then. If the table allows it, it goes into `history` as `state`, `place`, `at`, and the parcel is in the new state.
3. If the table does not allow it, it goes into `refused` as `scan`, `state`, `after`, where `after` is the state the parcel was in. The parcel stays in that state.
4. Before any scan of its road the state is `{{nothing}}`, and only `booked` may come.
5. A late scan can make a refused one right, or a right one wrong. The page always shows the road of all scans that have come so far.
6. The same `scan` counts once, however often it is sent, also in the same moment and after a restart. The answer is a normal `200`.
7. A `state` that is not in the table is `no_such_state`, and nothing of it is kept.
8. A parcel of which no scan was kept is `no_such_parcel`.

## What you are given

| Name | What it does |
|---|---|
| `{{next}}` | The table above, and `{{first}}` |
| `{{add}}` | Writes a scan at the end of the book, a file that outlives a restart |
| `{{of}}` | All written scans of a parcel, in the order in which they came |

Writing and reading take a moment, and other requests run meanwhile. The book writes whatever it is given.
