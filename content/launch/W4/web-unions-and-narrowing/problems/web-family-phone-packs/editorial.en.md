## The idea

Two things can be missing here, one inside the other: the pack, and the GB figure in it. `?.` walks in only if there is something to walk into. `??` gives a second value only when the first is missing. Together they fit in one line.

## Step by step

**1. Read the error.** `'member.pack' is possibly 'undefined'` is about Ammachi: no pack is noted for her, so `member.pack.gbLeft` would stop the whole page. The other gap, Dadaji's `gbLeft?`, gives no error at all, because a template prints anything, even `undefined`. You have to see that one in the types.

**2. Walk in with care.** `member.pack?.gbLeft` gives the figure, or `undefined` when there is no pack. Its type is `number | undefined`, and it covers both gaps at once.

**3. Say what stands in the gap.**

```ts
const gb = member.pack?.gbLeft ?? "not known";
```

`??` looks at the left side and asks one thing: is it `null` or `undefined`? If not, the left side stays, and `0` stays too.

**4. The same for the days.** `daysLeft` is always there in a pack, but the pack may not be.

## Common mistakes

- **`||` instead of `??`.** `||` leaves out everything that counts as false, so also `0`. Leena has used all her data, and her card says `not known`: the one person who needs a recharge is hidden.
- **Asking for the pack alone.** After `if (!member.pack)` the pack is safe, but Dadaji's pack has no figure for GB, and the card says `undefined`.
- **`?? 0`.** Now a missing figure looks like an empty pack. "We do not know" and "nothing left" are two different messages.
- **`(member.pack ?? {}) as Pack`.** The type now promises that `daysLeft` is there when it is not, and TypeScript believes it.

## The whole solution

[[code-tabs]]
