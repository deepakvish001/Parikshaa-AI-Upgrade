## The idea

A link carries 32 random bytes; nobody can try them all. Six digits are only a million values, and a program goes through those in minutes. So the strength of a code is not in the code. It is in the **count of tries**: with five tries, a guess is right five times in a million.

## Step by step

**1. A code is a text.** `String(42)` is `"42"`. Write it with zeros in front, and compare it as a text, never as `Number(code)`:

```js
const code = String(randomBelow(1_000_000)).padStart(6, "0");
```

`randomInt` from `node:crypto` stands behind `randomBelow`. `Math.random()` is not for secrets.

**2. Count first, compare after.** Read the tries, compare, write the tries back: that looks right, and it is a race. Eight requests at once all read 0, and all write 1. A program that sends a thousand at once has a thousand tries. So one step adds the try and says how many there are now:

```js
const kept = await addTry(phone);
const good = kept !== null && kept.tries <= TRIES && now() < kept.endsAt && kept.code === code;
```

The try itself is counted in, so the fifth may still be right and the sixth never is. In MongoDB this step is `$inc` with `findOneAndUpdate`.

**3. One use.** Two right requests at once are try 1 and try 2, and both are good. `removeCode` says who really removed the code, and only that one goes in.

**4. Look the code up by the phone.** `addTry(phone)` finds only this phone's code. A code looked up by its digits alone would open whichever account has it just now.

**5. One answer.** Unknown phone, wrong code, late code, dead code: all `401` with the same words. Asking for a code gives the same `202` to every phone.

## Common mistakes

- **Hoping that a hash protects the code.** Whoever reads the table tries a million values against it in a moment. An HMAC with a key kept outside the database is better, but the short life and the tries do the real work.
- **Counting tries in the browser** or in the session: a program begins a new one each time.
- **Closing the account after five tries.** Kill the code, not the account, or a stranger can keep Kavita out.

One hole is left. Whoever asks for a new code gets five new tries, and each SMS costs money. So asking needs a limit of its own: that is the next chapter.

## The whole solution

[[code-tabs]]
