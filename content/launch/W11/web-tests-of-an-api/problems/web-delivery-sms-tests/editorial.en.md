## The way of thinking

The desk does two things: it answers, and it asks another service to do something. The answer comes to your test. The SMS does not: it goes to a stranger's phone, and costs money. So a test that looks only at the answer sees half of the work.

The way out is in the first line of the app: `createApp({ sms })`. The app does not fetch the service for itself, it is **handed over**. So a test can hand over something else with the same shape: a stand-in.

## A stand-in that remembers

```js
const send = mock.fn(async () => {});
const desk = await openDesk(t, { send });
```

`mock.fn` makes a function that keeps a note of every call. Afterwards you can ask it two questions:

```js
assert.equal(send.mock.callCount(), 1);
assert.deepEqual(send.mock.calls[0].arguments, ["90000 00042", "MDU-42 was given to Meena"]);
```

**How often** finds the second SMS and the one that should never have gone out. **With what** finds the wrong name or the wrong phone. Make a new stand-in in each test, or the count holds the calls of the tests before.

## Nothing happened

For the refusals the important number is 0. A status of 400 or 409 does not prove it: the desk may send first and refuse afterwards. Ask for the status **and** the count.

## The bad day

The real service will be down one day, and you cannot order that day. A stand-in can have it whenever you like:

```js
const send = mock.fn(async () => {
  throw new Error("the SMS service is down");
});
```

Now three things can go wrong: the desk answers 500, it says `smsSent: true` though nothing went out, or it takes the delivery back. So look at the status, at `smsSent`, and once more at the parcel with `GET`. The answer to the `POST` alone may sound right while the parcel is on the way again.

## Common mistakes

- **Using the real service "just once".** Tests run many times a day, and each run is on the bill.
- **Counting only.** One call with the wrong words is still one call.
- **Testing the stand-in.** Calling `send` yourself and finding that it was called says nothing about the desk.

A stand-in has a limit too: it shows that the desk asks correctly, not that the real service understands. Teams try that separately, by hand or with a test account.

## The whole solution

[[code-tabs]]
