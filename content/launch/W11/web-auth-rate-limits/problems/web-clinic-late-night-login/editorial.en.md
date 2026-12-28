## The idea

Somebody who guesses passwords needs very many tries. If each try makes the next one wait longer, guessing takes years. But the wait must not hit the wrong person. So we ask first **who is being counted**: a browser that this owner has used before, or everybody else.

## Step by step

**1. Whose count?** Not the address: guesses can come from thousands of them. The count hangs on the account, and a known browser has one of its own:

```js
return known && known.account === account ? `browser ${known.browser}` : `strangers at ${account}`;
```

`req.signedCookies.known` is there only when the signature is ours. The signature says "we wrote this", and no more. **For whom** we wrote it stands inside, and must be compared, or anybody with an account here could use his own cookie at Asha's.

**2. How long?** The third wrong try gives 1 minute, then it doubles, with a top:

```js
Math.min(2 ** (wrong - 3), 15) * MINUTE
```

The top matters. Without it the wait soon lasts days, and a new browser of the owner's never gets in.

**3. Count before you look.** Checking a password takes time; with a real slow hash even more. If the wrong try is written down only afterwards, nine tries at one moment all find a clean count and get a look. So write each try down as wrong **before** the `await`, and delete the count if the password was right. A queue for each count is another good way.

**4. The same for unknown emails.** If only real accounts ever answer `429`, the limit itself tells who is a patient here. So unknown emails are counted like all others.

**5. Clear only your own count.** When Asha logs in from her known browser, the strangers' count stays. Otherwise each of her logins would give them new tries.

## Common mistakes

- **Locking the account.** Then anyone who knows an email can keep its owner out.
- **Comparing emails as typed.** `Asha@…` and `asha@…` would get three tries each; `accountOf` makes them one.
- **Refusing only after looking.** Then the answer for the right password differs, and the wait protects nothing.

## At work

This is called *login throttling* with *device cookies*. The counts belong into the shared database, with an end, so that made-up emails do not fill the memory. The cookie gets `Secure` as well. Beside it stand a limit by address, a check against known leaked passwords, and best of all a second factor.

## The whole solution

[[code-tabs]]
