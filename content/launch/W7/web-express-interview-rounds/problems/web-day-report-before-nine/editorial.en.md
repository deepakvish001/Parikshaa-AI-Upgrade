## The idea

The old code asks one question for each trip, and two more for its conductor and its stop. With 300 trips that is about 900 journeys to the database. Each is short, but they add up. The cure is to **collect the ids first, ask once for all of them, and put the parts together in memory**. Then the number of calls depends on the kinds of things we need (trips, sales, conductors, stops), not on how many there are.

The harder half is the second one: the new code must not change one field of the answer. Each corner of the old loop has to find its place in the new code.

## Step by step

**1. What must wait for what?** The trips come first, for their ids. Sales and conductors need only those, so they can go together. The stops come last, since only the sales tell which stops we need.

```js
const [sales, people] = await Promise.all([salesOfTrips(tripIds), conductors(conductorIds)]);
```

**2. Give each trip its sales.** Begin with an empty list for every trip, then share out the sales. A trip that sold nothing keeps its empty list and stays in the report.

```js
const salesByTrip = new Map(trips.map((trip) => [trip.id, []]));
for (const sale of sales) salesByTrip.get(sale.tripId).push(sale);
```

**3. Names by id.** `conductors(ids)` gives each record once, in its own order, and leaves out what it does not find. So its third record need not belong to the third trip. A `Map` from id to name does not care about that.

**4. The corners.** `??` keeps the id when a name is missing, and keeps `null` when there is no id. The sum for each person starts with the first trip, and `sort` leaves equal ones in the order they had. That is why ties come out as before.

At work people call this trouble "N+1 queries". In SQL the many ids go into one `IN (...)`, in MongoDB into `$in`.

## Common mistakes

- **`Promise.all` around the old calls.** Nobody waits for the one before, so it feels faster on a laptop. The store still gets every single call, now all in one moment.
- **Keeping the names in a variable for the next report.** The first report is right. After a name is corrected, the old one comes back until the server is restarted.
- **1.5% of the whole sum.** Two sales of 1500 paise give 23 + 23 = 46, but 1.5% of 3000 is 45. Rounding first and adding first are two different answers.
- **Adding up by name.** Two people called Sunil Patil become one, with the money of both.

## The whole solution

[[code-tabs]]
