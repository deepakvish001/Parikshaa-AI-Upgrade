## What I saw first

Vinod is right about the page. Signed in as Rohit I see my own bookings and one button, Cancel. In `public/app.js` the other button is made only for the office:

```js
if (me.role === "staff") state.append(vanPicker(booking), buttonFor(booking, "Mark delivered", "delivered"));
```

But the history says `30412`, and the server writes that number itself, from the sign-in. So the request did come from Rohit. It just did not come from a button.

## What I asked next

What does Raju's button send? In the Network tab: `PATCH /api/bookings/512` with `{"status": "delivered"}`. Then I sent the same request as Rohit, from the browser's console:

```js
await fetch("/api/bookings/512", { method: "PATCH", headers: { "content-type": "application/json" }, body: '{"status":"delivered"}' });
```

It answered `200`. A page is only one way to send a request. Anyone who can open the console can write another.

## Where it was

In `routes/bookings.js`. The history route stands behind `staffOnly`, and all of `/api/office` does too. The `PATCH` has a check of its own, but only for one of its two uses:

```js
if (status === "cancelled" && person.role !== "staff" && booking.customer !== person.number) {
```

For `delivered` nothing is asked at all. Then I read the list of routes once more, looking only for what stands between the path and the function. `PUT /:id/van` has nothing there either. Nobody has reported that one yet: any customer could move a neighbour's cylinder to another van.

## The repair

One route serves two kinds of people, so the rule has to look at what is being asked:

```js
if (person.role !== "staff") {
  if (status !== "cancelled") return res.status(403).json({ error: "Office only" });
  if (booking.customer !== person.number) return res.status(404).json({ error: "No such booking" });
}
```

It names the one thing a customer **may** do and refuses the rest. If a third status is added next year, it is closed to customers until someone opens it. The van route gets `staffOnly`, like its neighbours.

## Why the quick repairs are not enough

- **`staffOnly` on the whole `PATCH`.** Customers can no longer cancel, and the phone starts to ring.
- **"Only your own booking".** This stops Rohit, but Rekha could still tick off her own cylinder.
- **A table of roles, `cancelled: ["staff", "customer"]`.** The role is right, but *whose* booking it is gets lost, and anyone cancels anyone's.
- **Only the reported route.** The van stays open.
- **Hiding the button better.** The button was never the way in.

## How to see it sooner

Write the routes one below the other, and beside each one who may call it. A route without an answer stands out at once. And for each thing the page hides from someone, send that request as that very person: the server must refuse it by itself.

## The whole solution

[[code-tabs]]
