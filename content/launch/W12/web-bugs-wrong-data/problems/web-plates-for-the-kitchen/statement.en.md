> **From: Salim, head cook, Annapurna Caterers**
>
> Sunday 22 November, 7 in the morning. The Verma haldi has 10 plates. They rang for 5 more, so I typed 5 under **More plates** and pressed **Add**. The board says 105! We nearly cut onions for a hundred people. And the board should go from the smallest function to the largest, because that is how we cook. Before I added anything it began with 10, then 100, then 20, then 9, then 250. Imran adds plates from the phone in his van. When he added 5 to the Qureshi walima, it was right: 255. The page and the phones are used in three kitchens and must stay as they are.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `GET /api/functions` | `200` and all functions in cooking order |
| `POST /api/functions/1/more` with `{"plates": "5"}` (the page) or `{"plates": 5}` (a phone) | `200` and `{"id": 1, "name": "Verma, haldi", "hall": "At home, Hazratganj", "plates": 15}` |
| `POST /api/functions` with `{"name": "Bose, birthday", "hall": "Cantonment Club", "plates": "40"}` or `40` | `201` and `{"id": 6, "name": "Bose, birthday", "hall": "Cantonment Club", "plates": 40}` |

- Cooking order: the fewest plates first. Two functions of one size stand by name, A to Z.
- In every answer `plates` is a number, for old functions too.
- The plates that are sent are a whole number from 1 to 5000. An empty field, 0, `"2.5"` or `"five"` gets `400`.
- No name or no hall: `400`. A number that no function has: `404`.
- Every refusal is `{"error": "..."}`, and nothing changes.

The server listens on `process.env.PORT` and uses `express`.
