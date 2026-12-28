## The idea

A server does not need to know your password. It only needs to know, at login, whether you typed **the same one again**. So it keeps something made from the password, a hash, and forgets the password itself.

A hash is not secret writing. Secret writing has a key that turns it back; a hash has none. That is why an honest site can never tell you your old password: it can only let you set a new one. If a site mails you your password, it was keeping it.

## Step by step

**1. Signing up.** Make the hash, and put only that into the record:

```js
const owner = { flat, name, hash: await makeHash(password) };
```

`makeHash` takes a little time, so it gives a promise. Without `await` you would save a promise, which becomes `{}` in the file.

After that wait, look once more whether the flat is free. Someone else may have signed up for it while the hash was being made.

**2. Logging in.** You cannot compare the typed password with the hash: they are never the same text. Ask `sameAs`, again with `await`. A promise counts as true, so a forgotten `await` here would let **everybody** in.

**3. What goes out.** One small function decides what the world may see, and every answer uses it:

```js
const shown = ({ flat, name }) => ({ flat, name });
```

Naming what may go out is safer than removing what may not: a field added next year stays inside until somebody opens it.

**4. The log.** A log is copied, searched and read by many people. Print the flat, never the whole body.

## Common mistakes

- **Keeping the hash and also the password**, "for now".
- **Accepting the hash as a password.** Then whoever steals the file can log in with what is in it, and the hash has protected nobody.
- **Hiding the password but sending the hash.** A thief can try millions of common passwords against a hash at home.
- **`console.log(req.body)`** left over from finding a bug.

## The whole solution

[[code-tabs]]
