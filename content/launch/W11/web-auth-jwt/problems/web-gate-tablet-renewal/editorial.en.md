## The idea

A short pass cannot be called back, so it is short. The long token can be, because the server keeps a list. But a copy looks exactly like the original. How do you see that there are two?

Let each token work **once**. As long as one tablet uses it, every token is swapped for the next and nobody notices anything. If two hold the same one, sooner or later one of them comes with a token that is spent. That is the alarm.

## Step by step

**1. A family.** All tokens from one login carry the same family id. Spent rows stay in the store: a token that you have deleted looks like any unknown text, and no alarm rings.

**2. End it for both.** When a spent token comes, is it the thief, or the guard after the thief? You cannot know. So the family ends, and the real guard logs in again with a password. Only this family: the guard's other tablet has done nothing.

**3. Ask and write in one step.** Between `find` and `change` another request can slip in, and both see a fresh token. So the condition goes into the change itself:

```js
await change({ hash, spent: false }, { spent: true })
```

The store does this as a whole. One caller gets 1, every other gets 0.

**4. The next token first.** Why insert before spending? If you spend first, the second caller can end the family before the new token is in the store. It then arrives in a family that is gone, and lives for 14 days.

**5. Hashes alone.** A copy of the store must open nothing. The token is long and random, so a plain SHA-256 is enough here. For a password it would not be.

## Common mistakes

- **Refusing the spent token and no more.** The thief who renewed first keeps the newest one.
- **Ending all of the guard's logins.** Safe, but one old copy then puts out every tablet.
- **The long token in `localStorage`.** Any script on the page can read it there.

An honest page can also send two renewals at once, from two tabs. At work the page lets only one through at a time, and some services forgive a second use within a few seconds. A real server also clears out old rows, and a real database does the same trick with one `UPDATE … WHERE spent = false`.

## The whole solution

[[code-tabs]]
