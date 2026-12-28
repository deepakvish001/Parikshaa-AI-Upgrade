## What I saw

I did what the two people did. I asked for a link for `ST-20418`, read the token in `GET /ops/outbox`, and sent `POST /api/pin/reset` twice with the same token. Both answers were `204`. Then I signed in with `"next": "//annapurna-gas.example/pin"`, and the answer held `"goTo": "//annapurna-gas.example/pin"`.

So both faults are on the server, and the page only does as it is told.

## The link that never ends

What does the second reset go by? `pins.js` asks `consumerOf(token)`, and `links.js` looks at two things: is the token in the map, and is it younger than 30 minutes. Nothing in the road ever takes a link **out** of the map when it has done its work. The half hour is the only end it has, and 6:20 is inside it.

The same gap has a second door. Each new SMS adds a link, and the older ones stay. A person who presses "Send me a link" three times has three keys to the account lying in the phone.

Both close with one small function:

```js
export function closeLinksOf(consumer) {
  for (const [token, link] of links) if (link.consumer === consumer) links.delete(token);
}
```

`makeLink` calls it before it makes a new one, and `/reset` calls it after the pin is set. The place matters: called **before** the pin is looked at, a customer who types three digits loses the link and needs another SMS.

## The address that leaves the house

`goTo` was `next`, whatever it held. Testing for a slash at the start is not enough, because a browser reads `//name` as "another site, same protocol", and it reads `/\name` the same way. So I let the same rules decide that the browser uses:

```js
const here = "http://annapurna.invalid";
return URL.parse(next, here)?.origin === here ? next : "/";
```

If the address is still on `here` after it was read, it is ours. Note that the old value goes out, not a rebuilt one, so `/?month=2026-09` keeps its month.

## Why the short repairs fall short

- **A `used` mark on one link** answers Shukla ji's report, but the SMS from ten minutes earlier still works.
- **Refusing only `//`** stops this one message. The next one will have a backslash.
- **Always going to `/`** is safe, and breaks the monthly links that send people to sign in first.

## Seeing it sooner

For anything that should work once, write the test that does it twice. For any address that came from outside, ask who reads it at the end: here the browser does, so its reading counts, not ours.

## The whole solution

[[code-tabs]]
