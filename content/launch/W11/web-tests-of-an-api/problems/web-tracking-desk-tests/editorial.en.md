## Test it as a caller does

A caller of an API sees a status, some headers and a body, and nothing else. So the test does what a caller does: it starts the app, sends a real request, and looks at these three. It never looks into the app's `Map`. That is why the same tests stay green when someone writes the desk again in another way.

## Start it, and always close it

Port 0 means "any port that is free". The real number is known once the server listens:

```js
beforeEach(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
  desk = `http://localhost:${server.address().port}`;
});

afterEach(() => server.close());
```

Why not close it in the last line of the test? A failed `assert` throws. The lines below it do not run, the server goes on listening, and Node does not end while something listens. All looks well as long as the tests are green. On the day one turns red, the run hangs and never gives its exit code. `afterEach` runs in both cases; `try` with `finally` inside the test does the same.

There is a second gain: every test has a new desk, with no parcels of another test.

## Three things to look at

**Status.** `answer.ok` is true from 200 to 299. The rule says 201, so compare with 201.

**Headers.** `answer.headers.get("location")` must be the address of the new parcel. Build it from the id in the body, since nobody promised `KLM-1`. For the type, look only at the beginning:

```js
assert.match(answer.headers.get("content-type"), /^text\/plain/);
```

Without this test nobody notices when `res.send` sends the slip as `text/html`, which is what it does with a text by itself.

**Body.** Read it with `answer.json()` or `answer.text()`, with `await`. Compare the fields you know and leave room for others.

## Common mistakes

- **Only the status.** A 200 with half a parcel in it is still a 200.
- **Trusting the first answer.** The booking may show a whole parcel while `GET` leaves out the `status`. Ask again, at the address.
- **Too exact.** `"text/plain; charset=utf-8"` is what Express writes today, not what the desk promised.

## The whole solution

[[code-tabs]]
