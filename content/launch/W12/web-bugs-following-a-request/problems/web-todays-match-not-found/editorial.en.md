## What we saw

The board says "No match with this number", and the network panel shows why:

```
GET /api/matches/today   404   {"error":"No match with this number"}
GET /api/matches/next    404   {"error":"No match with this number"}
GET /api/matches         200   five matches
```

The server is alive and the page works: it shows the words that it was given. So the question is who gave them.

## What to ask next

A `404` can come from many places. Here the body helps more than the status. We search the project for "No match with this number", and it stands in one place: `routes/matches.js`, in the route for `/:id`.

But today's match has a route of its own, in `routes/screen.js`, and that one would have said "No match today". So our request never came there. Something else answered it first.

Now we read `server.js` as the request does, from top to bottom:

```js
app.use("/api/matches", matches);
app.use("/api/matches", screen);
```

Both routers begin with the same address, and `matches` comes first. Inside it, `/:id` fits **any** one word: `9`, and also `today`. It turns `"today"` into a number, gets `NaN`, finds no match with that number and answers `404`. The request is over. `screen` is never asked.

Each file alone is right. The bug lives only in the order of the two lines in a third file.

## The repair

The exact addresses come before the one that takes everything:

```js
app.use("/api/matches", screen);
app.use("/api/matches", matches);
```

`/today` and `/next` find their own route. A `9` fits neither of them, goes on to `matches` and is answered as before. One change repairs both addresses, because both had the same cause.

## Repairs that only look right

- **Moving only `/today`** above `/:id`. The big line on the board is right, and the line **Next** still says "No match with this number". After a repair, ask: who else is hidden in the same way?
- **An `if (id === "today")` inside `/:id`**, with the first match of the list. On the first day of the season it looks perfect. On 8 November it shows the match of 1 November.
- **Letting the page look through the fixtures list.** This gate is happy. The pavilion screen asks the same address and still gets `404`.
- **Answering `200` and `null`** on a day without a match. Then each screen that reads `match.home` breaks on the first free Sunday.

## How to see it sooner

- When an answer surprises you, first find out **which code wrote it**. The words of an error are a good address: search for them.
- Read routes in order. A part like `/:id` belongs after the fixed words beside it, also when they stand in another file.
- Some teams let the route for numbers take digits only, and pass on all else with `next()`. Then the order of the two lines no longer matters.
- One test for each address in the table of the statement, even one that only looks at `200`, would have caught this before Sunday.

[[code-tabs]]
