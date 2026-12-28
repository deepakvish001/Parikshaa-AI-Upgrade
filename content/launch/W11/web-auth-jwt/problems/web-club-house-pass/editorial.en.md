## The idea

With a session, the server keeps a list and the browser holds a number. With a signed pass there is no list: the pass itself says who it is, and its third part, the **signature**, proves that the office wrote it.

The signature is made from the first two parts and a secret. Change one letter of the payload and it no longer fits. To make one that fits, you need the secret, and that never leaves the server.

## Step by step

**1. Make the pass.** Choose what goes in, by name:

```js
jwt.sign({ sub: member.id, name: member.name }, secret, { algorithm: "HS256" });
```

`sub` is short for subject: whom the pass speaks about. Everybody can read a pass, so the phone number stays out.

**2. Take it from the header.** `Authorization: Bearer <pass>` has two words. The first says which kind of proof follows, and by the rules of HTTP its letters may be big or small. Another word means another kind of proof, so we refuse it.

**3. Let `verify` decide.** It works out the signature again and compares. When something is wrong it **throws**, so it stands in a `try`. Name the algorithm you expect too: the pass has a header that says how it was signed, and a stranger wrote that header.

**4. Refuse in one way.** Missing, broken or false, the answer is the same `401`. `WWW-Authenticate: Bearer` tells an honest program what it should send.

## What a thief would try

- **Change `sub`** and keep the old signature. `decode` would believe it; `verify` does not.
- **Sign with a secret of their own**, or leave the signature out.
- **Copy a real pass.** Against this a signature does not help. Our pass has no end yet, so a copied one would open the club for ever. The next problem gives it one.

## Common mistakes

- **`decode` for `verify`.** Everything works in your own tests, and everybody is let in.
- **The secret in the code.** It lies in the repository for all to copy. A real one has at least 32 random bytes and comes from the settings of the server.
- **`{ ...member }` in the pass.** A field added next year goes out with it.

At work people often use this very package, or `jose`.

## The whole solution

[[code-tabs]]
