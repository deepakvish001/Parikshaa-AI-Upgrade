## The idea

Before the routes, decide **what the server has to remember**. Here one list is enough: the taken seats, in the order in which people sat down. Its first element is the next to leave. The free seats are worked out from it, so the two can never disagree.

## Step by step

**1. The memory.** It lives outside the routes, and `SEATS` comes from outside the program. The environment holds only text, so make a number of it once:

```js
const SEATS = Number(process.env.SEATS);
let taken = [];
```

**2. The free seats.** Go from 1 to `SEATS` and keep those that are not taken. The list is then sorted by itself, and its first element is the lowest seat.

**3. Take.** First the refusal, with `return`, then the change, then the answer:

```js
const free = freeSeats();
if (free.length === 0) {
  return res.status(409).json({ error: "No seat is free" });
}
taken.push(free[0]);
res.status(201).json({ seat: free[0] });
```

**4. Leave.** `taken.shift()` removes the first element and gives it back. That is the reader who has sat the longest.

**5. Close, and all the rest.** `res.sendStatus(204)` answers without a body. The last `app.use` stands below all routes, so an unknown address and a known one with a wrong method both end there.

## Many at the same moment

Twenty people press the button together. Can two get seat 1? Not here. Node runs one piece of JavaScript at a time, and the route does not wait for anything between looking and taking. With a file or a database there would be an `await` in between, and then this question comes back.

## Common mistakes

- **The next seat is `taken.length + 1`.** It is right until the first reader leaves. Then a seat is given to two people.
- **A sorted `taken`.** It looks tidy, and forgets who came first.
- **`free.sort()`.** Without a function it compares the numbers as text, and seat 10 comes before seat 2. If you keep `free` as a list of its own, use `free.sort((a, b) => a - b)`.

## The whole solution

[[code-tabs]]
