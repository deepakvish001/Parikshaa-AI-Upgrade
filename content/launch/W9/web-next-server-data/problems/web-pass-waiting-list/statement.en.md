The trek to Chandni Pass is full, and people wait for a seat. The home page shows the waiting list. The club's app reads it and adds to it through `/api/waiting`. Both use `lib/waiting.ts`.

At the office they are puzzled. When the app adds a name, the app sees it, but the page never does, however often it is loaded.

**Repair `lib/waiting.ts`.** The page, the API and `lib/paper.ts` are ready. Keep the two functions `waitingList()` and `join(name)`.

- There is **one** list for the whole site. What the app adds is on the page at the next visit.
- The list begins with the three names on the paper at the office door, which `readPaper()` gives. While the server runs, the paper is read successfully only **once**, even when the first two visitors come at the same moment. No name may get lost then.
- When the office door is locked, `readPaper()` fails and the API answers 503. As soon as the door is open again, the next visit works.
- `join(name)` gives the person's place, counted from 1. Whoever is on the list already keeps their place and is not added again: `join("Anand Kumar")` gives `2`.

`GET /desk` tells how often somebody was sent to the paper: `{"read": 1}`. `POST /desk` with `{"locked": true}` locks the door.
