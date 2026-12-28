## The idea

Think of the thief who already has the register. With a fast hash and no salt their work is easy: they hash a long list of common passwords once, then look for equal texts. One graphics card does billions of these in a second, and everybody with the same password falls together.

Two things spoil this. A **salt** makes every text different, so each resident has to be attacked alone. A **slow hash** makes each guess cost time and memory.

## Step by step

**1. A salt for each call.**

```js
const salt = randomBytes(16);
```

This line stands inside the function. Outside it would run once, when the file is loaded, and all residents would share one salt. It must come from `randomBytes`, not from `Math.random`, the flat number or a counter: a salt that can be known in advance lets the thief do the work before the theft. The salt itself is no secret, it is kept beside the hash.

**2. The slow hash.** `scrypt` takes the password, the salt, the number of bytes and the options. It works with a callback; `promisify` turns that into a promise you can `await`.

**3. Write down how it was made.** The numbers go into the text. When the society takes a higher cost next year, the old texts still say how to check them.

**4. Do not hold up the gate.** Node runs your JavaScript on one thread. `scryptSync` keeps that thread until the hash is ready, and no other request is answered meanwhile. `scrypt` does the work on another thread. With a real cost a hash takes a good part of a second, so this is no small thing.

## Common mistakes

- **`async` in front of `scryptSync`.** The word `async` moves nothing to another thread. The gate count stays 0.
- **The salt mixed in as text, but kept as bytes.** `scrypt` must get the same bytes at login, or nobody comes in.
- **SHA-256 with a salt.** The texts differ, but a guess is still nearly free.

A real server takes a cost of `2 ** 17` with 8 and 1, which needs `maxmem` above Node's 32 MiB. If a package is allowed, Argon2id is the first choice today. A real server also keeps its records in a database.

## The whole solution

[[code-tabs]]
