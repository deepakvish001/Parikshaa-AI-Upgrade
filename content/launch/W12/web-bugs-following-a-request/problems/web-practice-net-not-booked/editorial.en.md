## What we saw

The page says "Could not book" and no more. These are the page's own words, the same for every kind of trouble. So we need the words behind them. Open the network panel, press **Book** once, and read the new line:

```
POST /api/booking   404
{"error":"No such address: POST /api/booking"}
```

## What to ask next

**The status first.** A `404` on a request that saves something is a strong sign. A taken hour would be `409`, a missing name `400`, a server that broke `500`. Here no booking was refused. The request never came to the code that books.

**Then the body.** It repeats what was asked: a method and an address. Put it beside the row in the table:

```
asked     POST /api/booking
offered   POST /api/bookings
```

One letter is missing. The board loads because it asks for `/api/bookings`, with the `s`.

**Now the other button.** Do not guess that it is the same letter. Press **Give back** at Farida's name and look again:

```
POST /api/bookings/3   404
{"error":"No such address: POST /api/bookings/3"}
```

This address is right. The word in front of it is not: the server gives an hour back on `DELETE`. For a server, method and address together are the name of the door. `POST /api/bookings/3` and `DELETE /api/bookings/3` are two different doors, and the first one does not exist.

## Where it was

Both are in `public/nets.js`. The page has a small helper that always sends a `POST`, and the button **Give back** uses it too. We let the helper take the method:

```js
const response = await send("POST", "/api/bookings", { net, hour, name });
```

```js
const response = await send("DELETE", `/api/bookings/${id}`);
```

The page changes and not the server, because the phone app proves that the server is right, and it asks for the addresses as they are.

## Repairs that only look right

- **Giving the server the page's address.** `app.use("/api/booking", …)` and the page works. The phone app now gets a `404` for everything. Offering both addresses keeps everybody happy today, but from then on two names for one thing must be looked after.
- **Repairing the booking and going home.** The two buttons show the same status for two different reasons. After the letter, **Give back** still fails.
- **Taking out `if (!response.ok)`,** because it "always says no". It was the one honest line. Without it the page says `Booked` when the phone app took the hour a moment before.

## How to see it sooner

Read the line in the network panel from left to right: method, address, status, and then the body. A `404` with HTML or "no such address" means that the door is not there; a `404` with "No such booking" means that the door is there and the thing is not.

A server helps when its last handler says what was asked for, as this one does. And a page should write each address once, at the top of the script, so that the letter can only be forgotten in one place.

[[code-tabs]]
