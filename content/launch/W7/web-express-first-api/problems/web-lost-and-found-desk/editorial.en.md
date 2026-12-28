## The idea

Each rule has its own place in Express, and the order of the places matters. What must see every request comes first (the log), then what reads bodies and cookies, then the routes, and last the function that turns errors into answers. The one hard part is the claim: **look and change must be one step**, or two people both find the item free.

## Step by step

**1. The log.** When a request comes in, its status is not known. The response tells when it is done:

```js
res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode}`));
```

It must stand before `express.json()`, or a broken body is answered without a line. It prints the address and never the body, so the pin stays out.

**2. Staff only.** `req.signedCookies.desk` holds the value only when the signature is ours. `req.cookies` holds whatever the client wrote.

**3. Shapes with zod.** `z.string().trim().min(1)` refuses a missing title and one of spaces alike. `safeParse` gives an answer instead of throwing.

**4. One change at a time.** `load`, look, `save` takes 60 ms. A second claim that starts inside this time reads the old register. So each change waits for the promise of the one before it:

```js
const mine = last.then(async () => { /* load, change, save */ });
last = mine.catch(() => {});
```

The `catch` matters: one failed change must not stop all the later ones.

**5. Errors.** A function with **four** parameters after the routes receives them. A broken body comes with the type `entity.parse.failed`.

## Common mistakes

- **Keeping the items in a variable.** All looks right until the first restart.
- **Checking `claimedBy` before the wait.** The check is right and still too early.
- **Logging `req.body`** to find a bug, and leaving it there.

## The whole solution

[[code-tabs]]
