## The idea

This way of signing in is called the **OAuth code flow**. The person proves who they are at Town ID. The browser carries home only a **code**: a short text that works once and is worth nothing without the app's secret. Your server swaps it, from server to server.

One question is left. The back address can be opened by anybody, also from a link in a chat. How do you know that this browser began this sign-in? That is what `state` is for.

## Step by step

**1. Give the browser half of a pair.** Make a random `state`. One copy travels through Town ID, the other stays in a cookie of this browser. A stranger can put the first into a link. They cannot put the second into somebody else's browser.

**2. Compare first, before all else.** Do it before the code, and before the error, too:

```js
if (!expected || state !== expected) // refuse
```

The first half matters. Without a cookie and without a `state`, both are `undefined`, and `undefined === undefined` is true.

**3. Use it once.** Clear the cookie as soon as it has matched.

**4. Then the rest.** The person may have said no. The code may be old. Neither is a crash.

**5. A session of your own.** From here on Town ID has nothing to do with it: your cookie, your rules.

## What a thief would try

The neighbour begins to sign in, stops one step before the end and sends that address to you. The code in it is real, and it stands for **them**. Whatever you save after that lies in their account.

## Common mistakes

- **A list of all given states on the server.** The neighbour's `state` is on it. The question is not "do we know it" but "is it yours".
- **One `state` for everybody.** Then the neighbour has the same as you.
- **`SameSite=Strict`** on this cookie. The browser comes back from another site and would not send it.
- **The secret in the address.** It lands in the browser's history and in logs.

At work people use a package such as `openid-client`. It adds **PKCE**, a second random text that ties the code to this one sign-in. Today it is advised for servers as well. The other side compares the back address letter by letter with the registered one, as our `town.js` does.

## The whole solution

[[code-tabs]]
