## The idea

A signed pass cannot be called back. The server keeps no list, so there is nothing to cross out, and a copied pass is as good as the real one. What we can do is give it a short life. The end stands **inside** the pass, under the signature, so nobody can move it.

## Step by step

**1. Seconds, not milliseconds.** `now()` counts milliseconds, like `Date.now()`. A JWT counts whole seconds:

```js
const seconds = () => Math.floor(now() / 1000);
```

Forget this and `exp` lies more than fifty thousand years ahead. Your own tests may still be green if both sides make the same mistake. The first pass from somebody else's program shows it.

**2. Write both times.** `iat` ("issued at") and `exp` ("expires"), ten minutes apart.

**3. One clock.** The package asks the computer for the time unless we tell it. With `clockTimestamp` it uses ours. A server whose clock can be moved can be tested: nobody waits ten minutes for a check.

**4. Which error?** `verify` looks at the signature first and at the time after that. So `TokenExpiredError` means: ours, but late. An honest app then fetches a new pass. Everything else is `invalid`. A false pass never hears that it is only late.

**5. No end at all.** `verify` checks `exp` if it is there. If it is missing, the pass is good for ever. Perhaps an old program made it, before anybody thought of an end. So we ask for `exp` ourselves.

## Common mistakes

- **`error instanceof JsonWebTokenError` first.** `TokenExpiredError` is a kind of `JsonWebTokenError`, so a late pass is called `invalid`.
- **A long life, to be on the safe side.** It is the safe side for the thief: that is how long a stolen pass works.
- **Letting the phone decide.** Its clock belongs to whoever holds it.

At work people write `expiresIn: "10m"` and let the package use the real clock, often with a `clockTolerance` of some seconds, because the clocks of two servers are never quite the same. A real lift would also ask whether the pass has been used.

## The whole solution

[[code-tabs]]
