## The idea

A hash is slow so that a thief with the file can try only a few passwords a second. Machines get faster every year, so the cost has to grow. But a hash cannot be turned back, so you cannot take the old ones and make them again. You have to wait for the one moment when the server holds the password and knows that it is right: **just after a good login**.

## Step by step

**1. Check first.** `matches` reads the kind and the cost from the saved text, so old records keep working. Nothing may change before it says `true`. Otherwise a stranger's wrong password becomes the owner's new one.

**2. Is it weak?** Read the first two parts of the text:

```js
return kind !== "scrypt" || Number(cost) < COST;
```

Use `<`, not `!==`: if one server still runs with last year's `COST`, it must not make a strong hash weak again. And use `Number`, because as texts `"16384"` is smaller than `"8192"`.

**3. Replace it.** Make a new hash **from the password**, not from the old hash, and give it to `replaceHash` together with the old one. The store writes only if the old hash is still there. If the owner changed the password in that moment on another phone, the old password does not come back.

**4. Saving may fail.** The owner gave the right password, and the old hash still works. So catch the error, print one line without the hash, and let them in. The next login tries again.

## Common mistakes

- Writing a new hash at every login: more work, more writes, and nothing gained.
- Printing the whole record or the whole error while looking for a bug.
- Forgetting the people who never log in. Their weak hashes stay. After some months a real site removes those hashes and asks for a new password by mail, or puts the old hash itself through the strong one.

People at work take a package such as `argon2`, whose `needsRehash` answers step 2, and a database that changes the row only where the old hash still stands. Until all records are strong, a login for a weak one is quicker to check: one more reason to finish the move.

## The whole solution

[[code-tabs]]
