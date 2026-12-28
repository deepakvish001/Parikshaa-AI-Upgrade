## A request that nobody at the club has sent

Such a call from another company's server is called a **webhook**. There is no visitor, no cookie and no form behind it, so this is work for a route handler. Its address is no secret for long, and whoever finds it can send what they like. Hence the seal.

The seal is an HMAC: a sum over the text and a word that only both sides know. Who does not know the word cannot make a seal, and who changes one letter of the text spoils it.

## The text as it came

```ts
const text = await request.text();
```

This is the line that matters most. `request.json()` would give an object, and the object has forgotten how it was written. `JSON.stringify` writes it again, in our way: without the two spaces, without the line breaks, with `1200` for `1200.0`. For a person it is the same message, for the seal it is another one. The trap is a mean one, since it works in your own tests, where you have sent the text of `JSON.stringify` yourself.

So: read once, as text. Test the seal. Then `JSON.parse` the same text. In a route handler there is no body parser to switch off, so nothing gets in the way.

## Comparing

`===` would give the right answer. It stops at the first sign that differs, though, and in theory the time it takes tells an attacker how much was right. `timingSafeEqual` always looks at everything, but it throws when the lengths differ, so the length comes first.

## Twice is normal

The service waits a few seconds for our answer. If the line breaks just then, it does not know whether we have the message, and sends it again. That is right: a message twice is better than none. The `id` says that it is the same one. With a real database, a unique index on it does this work, also for two at the same moment.

For the same reason we answer 200 to news that we do not need. A 400 would mean "send it again", for days.

## Quick answers

Answer as soon as the message is kept. Whoever sends the thank-you mail first and answers afterwards gets the message a second time.

[[code-tabs]]
