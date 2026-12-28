> **From: Meenal, scorer, Shivaji Ground**
>
> Rohan Pawar was out for 0 this afternoon, bowled Kulkarni. I chose him, typed 0 and "b Kulkarni" and pressed **Save**. The remark came, but the scorecard still says "Yet to bat". Then I emptied Sahil's remark, "Check with the umpire", because the umpire has decided. I pressed Save, and the old remark is back. Other scores and remarks change as they should.
>
> **And from Vikas, announcer:** each time somebody opens **Top scorers**, the batting order on the scorecard is mixed up the next time it loads, for everyone. It stays so until we restart the server.

**Find out why and repair it.** There is more than one thing to find.

How it should work:

| | |
|---|---|
| `GET /api/scorecard` | `200` and `{"match": "…", "total": 144, "batters": [{"id": 18, "name": "Imran Shaikh", "score": "41", "remark": "not out"}, …]}` |
| `GET /api/top` | `200` and `[{"name": "Joseph D'Souza", "runs": 57}, …]` |
| `PATCH /api/players/7` with `{"runs": 16}`, `{"remark": "lbw"}` or both | `200` and the batter's line as in the scorecard |

- The scorecard is in batting order: the order of `data/innings.json`. The `id` is the shirt number.
- `score` is the runs as text, or `"Yet to bat"` where `runs` is `null` in that file.
- Top scorers are the three highest scores, highest first; with equal scores, the one who bats earlier is first. Who is yet to bat is not among them.
- A field that is not sent stays as it was. A remark may be empty.
- Runs that are not a whole number from 0: `400`. A shirt number nobody has: `404`. Both with `{"error": "..."}`.

The server listens on `process.env.PORT` and uses `express`.
