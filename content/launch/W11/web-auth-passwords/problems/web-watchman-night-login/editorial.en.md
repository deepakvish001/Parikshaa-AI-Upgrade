## The idea

The kept text holds everything that is needed to make the hash **again**: the kind, three numbers and the salt. Take the password that was typed, go down the same road, and see whether you arrive at the same 32 bytes.

It may look odd that the cost and the salt lie openly beside the hash. They are no secret. The salt only makes sure that two guards with the same password have different hashes, so that one list made in advance does not open them all. The cost makes each guess slow. A thief with the file has to pay it for every guess and every guard. With a fast hash such as SHA-256, one graphics card tries billions of passwords in a second.

## Step by step

**1. Read the numbers from the text.** A society raises its cost over the years, and old records stay as they were. If the numbers are fixed in the code, half the guards cannot log in.

**2. Look before you trust.**

```js
if (parts.length !== 6 || parts[0] !== "scrypt") return false;
```

**3. Always ask for 32 bytes.** Suppose you ask for `hash.length` bytes and the hash is missing. `scrypt` then gives 0 bytes, the kept hash has 0 bytes, and the two are equal. Every password opens that badge.

**4. Compare with `timingSafeEqual`.** `===` may stop at the first letter that differs, so its time tells how much was right. `timingSafeEqual` takes the same time wherever the difference is. It throws when the lengths differ, so look at the length first.

**5. Refuse without falling.** `scrypt` throws for a cost that is not a power of 2. That is one damaged record: answer `false`, and write the reason to the log, never the password.

## Common mistakes

- **Accepting the kept text itself as a password.** Then the file is a list of passwords.
- **A `catch` that says nothing.** Node gives `scrypt` 32 MiB unless you raise `maxmem`. A real cost of `2 ** 17` needs more, so every right password would be refused and nobody would know why.
- **No `await`** on `scrypt`: you compare a promise.

At work people use Argon2id from a package, whose check function does all of these steps. A real server also keeps the guards in a database and limits how often one may try.

## The whole solution

[[code-tabs]]
