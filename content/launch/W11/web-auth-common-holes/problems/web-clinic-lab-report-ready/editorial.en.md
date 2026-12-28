## The idea

The message comes from outside, twice over: somebody sent it, and it tells our server where to go. So there are two questions. **Is it from the lab?** The signature answers that. **May we go there?** Our own list answers that, even for a signed message, because the lab can also make a mistake.

## Step by step

**1. A secret that got out is dead.** Moving it out of the code is not enough: it stays in the history of the repository. A new one must be agreed on, and the old one refused **at once**. A planned change is different: both stand in `LAB_SECRETS` for some days, the lab starts to sign with the new one, and then the old one goes.

**2. Sign what came.** `JSON.stringify(JSON.parse(body))` can differ from the body in a single space, and then the signature differs completely. So the HMAC takes `rawBody`.

**3. An empty list believes nobody.** `"".split(",")` gives `[""]`. Without `filter`, that is a secret which everybody knows: the empty text.

**4. Read the address with `URL`, then compare whole parts.**

```js
url.protocol === "https:" && hosts.includes(url.hostname) && url.port === ""
```

`startsWith("https://files.lab.example")` also likes `https://files.lab.example.pharmacy.example`. And the part before an `@` is a user name, not a host.

**5. Each redirect is a new address.** The first one may be the lab's, and its `location` can still point into our building. So `allowed` stands inside the loop, before each `get`. Its second argument makes a whole address out of a short one.

Sending a server to places that only the server can reach is called **SSRF** (server-side request forgery).

## Common mistakes

- **Checking only the first address.** `fetch` follows redirects by itself; at work write `redirect: "manual"`.
- **A list of forbidden hosts.** Every machine has many names and numbers. Say what is allowed.
- **Comparing with `===`.** `timingSafeEqual` does not tell by its time how much was right, but it needs equal lengths.

At work also look at the number behind the name (DNS): an allowed name must not lead to a private address, and you connect to the very number you have checked. Add a limit for time and size.

## Looking back

Seven problems, one habit. Never trust what comes in: a text, a name, a key, an address. Do not list what is bad; say what is allowed. And build a second wall, because one day the first will have a hole.

## The whole solution

[[code-tabs]]
