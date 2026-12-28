## The idea

For a few minutes a reset link is **as good as a password**. So treat it like one: nobody can guess it, we do not keep it as it is, it ends soon, and it is used up. And the form that asks for it stands open to the whole world, so it must not tell who has an account.

## Step by step

**1. One answer for all.** A `404` for an unknown email turns the form into a list of who works at the clinic. This is called *user enumeration*. The words must be the same, and the time too, since finding a person and writing a letter takes longer than doing nothing. Here the answer goes out first and the work follows:

```js
res.status(202).json({ message: "If this email is with us, a letter is on its way." });
const person = await personByEmail(email);
if (person === null) return;
```

At work the letter usually goes into a queue, which has the same effect.

**2. Keep the hash.** `links.json` is in every backup. If it holds tokens, whoever reads a copy can use each open link. Keep the SHA-256 as the key, and when a token comes back, hash it again and look that up. A plain fast hash is enough: nobody can try all values of 32 random bytes. A password is short, so it needs a slow hash such as scrypt.

**3. An end.** `now()` counts in **milliseconds**, so 15 minutes are `15 * 60 * 1000`. The link is over when `now() >= kept.endsAt`.

**4. The order in `/reset`.** Shape of the token, shape of the password, the link, its end. Only then remove the link and set the password. If the link is removed first, a password of nine characters costs the person a new letter.

**5. No login.** The person now logs in with the new password, on the one road where all the rules for a login stand. A reset that also logs in is a second road that somebody must guard.

## Common mistakes

- **The same status, but other words.** "A letter is on its way" and "If this email…" can be told apart.
- **Building the link from `Host`.** The address comes from the settings, as in the welcome letter.
- **Locking the account when a reset is asked.** Then any stranger can lock Farida out.

Sessions that were open before the reset still go on here, and two resets at the same moment are not thought of. That is the next problem.

## The whole solution

[[code-tabs]]
