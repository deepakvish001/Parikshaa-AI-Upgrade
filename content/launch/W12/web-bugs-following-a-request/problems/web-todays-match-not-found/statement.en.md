> **From: Joseph, gate 1, Shivaji Ground**
>
> Sunday 8 November, 8:40 in the morning, people are coming in. The big screen at the gate should show today's match: Shivaji Cricket Club against Deolali Union, 9:30. Instead it says "No match with this number", and the line **Next** below says the same. I never typed a number, the screen opens by itself. The match is there: it stands in the fixtures list under the board, and when I press it, the board shows it. The screen in the pavilion asks the same addresses and has the same trouble, so please keep them.

**Find out why and repair it.** The ground's day comes from `clock.js`; here it is set to `2026-11-08`.

How it should work:

| Request | Answer |
|---|---|
| `GET /api/matches/today` | `200` and `{"id": 7, "date": "2026-11-08", "time": "09:30", "home": "Shivaji Cricket Club", "away": "Deolali Union", "overs": 40, "entry": 30}` |
| `GET /api/matches/next` | `200` and the first match of a later day |
| `GET /api/matches` | `200` and all matches, by date and time |
| `GET /api/matches/9` | `200` and match 9 |

- Two matches on one day: `today` and `next` give the earlier one.
- A day without a match: `today` gets `404` and `{"error": "No match today"}`.
- No later match: `next` gets `404` and `{"error": "No more matches this season"}`.
- A number that no match has, or any other word in its place: `404` and `{"error": "..."}`, in your words.

The server listens on `process.env.PORT` and uses `express`.
